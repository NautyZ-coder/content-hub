# Analytics Dashboard — Design Spec
**Date :** 2026-05-29
**Statut :** Approuvé

---

## Contexte

Refonte de la page `/analytics` existante (actuellement un placeholder basique). Nouvelle version : page de données multi-plateforme (Instagram + LinkedIn agrégés) avec vrais graphiques Recharts, date picker, KPIs calculés dynamiquement.

**Principes architecturaux appliqués (senior-architect + senior-backend) :**
- Séparation stricte données / logique / présentation
- Hook dédié pour la logique de filtrage — remplaçable par un appel API sans toucher les composants
- Validation des inputs (date range) à la frontière du hook
- `useMemo` sur tous les calculs coûteux
- Aucune donnée sensible dans les mocks ou le state

---

## Stack

- Next.js 16.2.6 (App Router), React 19, TypeScript 5
- Tailwind CSS v4
- shadcn/ui (Card, Badge, Button)
- **Recharts** (à installer : `npm install recharts`)
- Path alias `@/` = project root

---

## Architecture

### Fichiers

```
/app/analytics/page.tsx                    ← "use client" — dateRange state, orchestration

/components/analytics/
  DateRangePicker.tsx                      ← presets 7j/30j/90j/12m + inputs date custom
  KpiGrid.tsx                              ← grille 4 KpiCard
  KpiCard.tsx                              ← carte KPI individuelle (valeur + trend)
  ImpressionsChart.tsx                     ← LineChart impressions + portée (Recharts)
  EngagementChart.tsx                      ← BarChart engagement par plateforme (Recharts)
  SubscriberGrowthChart.tsx                ← LineChart cumulative abonnés (Recharts)
  TopPostsTable.tsx                        ← tableau top 5 posts

/hooks/
  useAnalyticsData.ts                      ← logique de filtrage + calcul KPIs + séries

/lib/mock-data.ts                          ← ajout : analyticsTimeSeries[], analyticsTopPosts[]
```

### Flux de données

```
page.tsx
  ├── dateRange: DateRange (useState, défaut 30j)
  ├── useAnalyticsData(dateRange) → { kpis, impressionsSeries, engagementSeries, subscriberSeries, topPosts }
  ├── DateRangePicker ← dateRange, onChange
  ├── KpiGrid ← kpis
  ├── ImpressionsChart ← impressionsSeries
  ├── EngagementChart ← engagementSeries
  ├── SubscriberGrowthChart ← subscriberSeries
  └── TopPostsTable ← topPosts
```

---

## Types

```ts
// Ajoutés à lib/mock-data.ts

export type Platform = "instagram" | "linkedin"

export type AnalyticsDataPoint = {
  date: string           // "YYYY-MM-DD"
  impressions: number
  reach: number
  engagementRate: number // en %, ex: 4.2
  newFollowers: number
  platform: Platform
}

export type AnalyticsTopPost = {
  id: string
  platform: Platform
  caption: string
  impressions: number
  likes: number
  comments: number
  engagementRate: number
  date: string
}

// Dans hooks/useAnalyticsData.ts

export type DateRange = {
  from: string   // "YYYY-MM-DD"
  to: string     // "YYYY-MM-DD"
}

export type KpiData = {
  totalImpressions: number
  totalReach: number
  avgEngagementRate: number
  totalNewFollowers: number
  impressionsDelta: number    // % vs période précédente
  reachDelta: number
  engagementDelta: number
  followersDelta: number
}

// Type partagé entre les 3 graphiques — champs optionnels selon le graphique :
// ImpressionsChart utilise : date, impressions, reach
// SubscriberGrowthChart utilise : date, newFollowers (cumulatif)
// EngagementChart utilise : date, instagram, linkedin (taux par plateforme)
export type ChartDataPoint = {
  date: string
  impressions?: number
  reach?: number
  newFollowers?: number
  instagram?: number
  linkedin?: number
}
```

---

## Composants

### `DateRangePicker`

Props : `value: DateRange`, `onChange: (range: DateRange) => void`

- Boutons preset : 7j / 30j / 90j / 12m — calculent `from` = today - N, `to` = today
- Deux inputs `type="date"` pour range custom
- Validation : `from <= to` obligatoire ; si invalide, ne pas appeler `onChange`
- Preset actif mis en évidence (ring indigo)
- Pas d'état interne — composant contrôlé

### `KpiCard`

Props : `label: string`, `value: string`, `delta: number`, `unit?: string`

- `delta > 0` → emerald + TrendingUp
- `delta < 0` → red + TrendingDown
- `delta === 0` → zinc + Minus
- Format delta : "+12%" ou "-3%"
- Valeur en gros, label en petit, delta en bas

### `KpiGrid`

Props : `kpis: KpiData`

- 4 colonnes responsive (2 sur mobile, 4 sur desktop)
- Rend 4 `KpiCard` : Impressions, Portée, Engagement moyen, Nouveaux abonnés

### `ImpressionsChart`

Props : `data: ChartDataPoint[]`

- `LineChart` Recharts, 2 lignes : impressions (indigo) + portée (violet)
- Axes : X = date formatée courte ("1 mai"), Y = nombre formaté (k)
- Tooltip custom dark
- `ResponsiveContainer` width="100%"

### `EngagementChart`

Props : `data: ChartDataPoint[]`

- `BarChart` Recharts, 2 barres groupées par date : instagram (pink) + linkedin (blue)
- Y = taux d'engagement en %
- Tooltip custom dark

### `SubscriberGrowthChart`

Props : `data: ChartDataPoint[]`

- `LineChart` Recharts, 1 ligne (emerald), valeurs cumulatives
- Tooltip custom dark

### `TopPostsTable`

Props : `posts: AnalyticsTopPost[]`

- Tableau sobre, 5 lignes max
- Colonnes : # | Plateforme (badge) | Caption (tronquée 2 lignes) | Impressions | Likes | Engagement%
- Trié par impressions décroissantes (déjà trié dans le hook)
- Pas de pagination (top 5 fixe)

---

## Hook `useAnalyticsData`

```ts
function useAnalyticsData(dateRange: DateRange): {
  kpis: KpiData
  impressionsSeries: ChartDataPoint[]
  engagementSeries: ChartDataPoint[]
  subscriberSeries: ChartDataPoint[]
  topPosts: AnalyticsTopPost[]
}
```

**Logique interne :**
1. Validation : si `dateRange.from > dateRange.to` → fallback silencieux sur 30 derniers jours
2. Filtrage de `analyticsTimeSeries[]` sur `[from, to]` inclus
3. Calcul KPIs :
   - `totalImpressions` = somme
   - `totalReach` = somme
   - `avgEngagementRate` = moyenne pondérée par impressions
   - `totalNewFollowers` = somme
   - Deltas = comparaison avec période précédente de même durée
4. Séries pour graphiques : regroupement par date, agrégation par plateforme
5. `subscriberSeries` = cumulative (chaque point = somme depuis le début de la période)
6. `topPosts` = filtre `analyticsTopPosts[]` sur la période, top 5 par impressions
7. Tout enveloppé dans `useMemo` — recompute uniquement si `dateRange` change

---

## Mock data

`analyticsTimeSeries[]` : 365 entrées (un an), 2 plateformes, données réalistes avec variance.
Générées programmatiquement dans `mock-data.ts` (boucle, pas de littéral géant).

`analyticsTopPosts[]` : 20 posts fictifs répartis sur l'année, mélange Instagram/LinkedIn.

---

## Sécurité & confidentialité

- Aucune donnée réelle, token, clé API ou identifiant utilisateur dans les mocks
- Captions fictives en français — aucun nom de personne réelle
- Pas de `console.log` dans le hook ou les composants
- Validation du date range en entrée du hook — pas d'injection possible côté filtrage

---

## Ce qui est remplacé

`app/analytics/page.tsx` est entièrement réécrit.
`components/shared/ChartPlaceholder.tsx` reste en place (utilisé par d'autres pages).
`analyticsStats`, `impressionsData`, `contentTypeData` dans `mock-data.ts` sont conservés (compatibilité) mais ne sont plus utilisés par la nouvelle page.

---

## Hors scope

- Intégration API Metricool réelle
- Export PDF / CSV
- Comparaison multi-périodes simultanée
- Filtrage par plateforme individuelle (prévu phase 2)
