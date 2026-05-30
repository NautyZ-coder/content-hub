# Calendrier Éditorial — Design Spec
**Date :** 2026-05-30
**Statut :** Approuvé

---

## Contexte

Refonte de la page `/calendar` existante (hardcodée Mai 2026, 1 post/jour max, aucune navigation, aucun filtre). Nouvelle version : calendrier éditorial mensuel interactif avec navigation, filtre plateforme, plusieurs posts par jour, chips colorées et panneau latéral au clic sur un jour.

---

## Stack

Identique au projet existant :
- Next.js 16.2.6 (App Router), React 19, TypeScript 5
- Tailwind CSS v4, shadcn/ui (Button, Badge)
- Path alias `@/` = project root

---

## Architecture

### Fichiers

```
/app/calendar/page.tsx                    ← "use client" — états UI (year, month, platformFilter, selectedDay)

/components/calendar/
  MonthHeader.tsx                         ← navigation ←/→ + titre mois + filtres plateforme
  CalendarGrid.tsx                        ← grille CSS 7 colonnes, génère les CalendarDay
  CalendarDay.tsx                         ← cellule d'un jour (numéro + chips + clic)
  PlatformChip.tsx                        ← chip colorée individuelle (plateforme + statut)
  DayPanel.tsx                            ← panneau latéral slide-in

/hooks/
  useCalendarData.ts                      ← filtre + regroupe posts par jour → Map<number, CalendarPost[]>

/lib/mock-data.ts                         ← ajouter : CalendarPlatform, CalendarStatus, CalendarPost types + calendarPosts[]
```

### Flux de données

```
page.tsx
  ├── year: number, month: number (useState, défaut mois courant)
  ├── platformFilter: CalendarPlatform | null (null = toutes)
  ├── selectedDay: number | null
  ├── useCalendarData(year, month, platformFilter) → DayPosts: Map<number, CalendarPost[]>
  ├── MonthHeader ← year, month, platformFilter, onPrevMonth, onNextMonth, onFilterChange
  ├── CalendarGrid ← year, month, dayPosts, selectedDay, onSelectDay
  └── DayPanel ← selectedDay, posts (filtrés du jour), onClose
```

---

## Types

```ts
// Ajoutés à lib/mock-data.ts

export type CalendarPlatform = "instagram" | "linkedin" | "youtube" | "x"
export type CalendarStatus = "published" | "scheduled" | "draft"

export type CalendarPost = {
  id: string
  date: string            // "YYYY-MM-DD"
  platform: CalendarPlatform
  status: CalendarStatus
  caption: string
  time?: string           // "HH:MM", optionnel
}

// Dans hooks/useCalendarData.ts

export type DayPosts = Map<number, CalendarPost[]>  // day number → posts[]
```

---

## Données mock

`calendarPosts[]` : ~30 posts répartis sur 3 mois (mois précédent, mois courant, mois suivant) pour permettre la navigation. Distribution : Instagram + LinkedIn en majorité, quelques YouTube et X. Mix de statuts published/scheduled/draft. Aucune donnée confidentielle ou réelle.

---

## Composants

### `MonthHeader`

Props : `year`, `month`, `platformFilter: CalendarPlatform | null`, `onPrevMonth`, `onNextMonth`, `onFilterChange`

- Titre centré : "Mai 2026" (format `MMMM YYYY` en français via `Date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })`)
- `month` est 0-indexed (JS convention : janvier = 0, décembre = 11)
- Boutons `←` / `→` à gauche et droite du titre
- Groupe de filtres : [Tous] [IG] [LI] [YT] [X]
- "Tous" = `platformFilter === null` → sélectionner une plateforme le désactive
- Bouton actif : fond indigo-600, texte blanc
- Stateless — toute logique remonte via callbacks

### `PlatformChip`

Props : `platform: CalendarPlatform`, `status: CalendarStatus`, `caption: string`

Couleurs par plateforme :
- instagram → `text-pink-400 bg-pink-500/20 border-pink-800`
- linkedin → `text-blue-400 bg-blue-500/20 border-blue-800`
- youtube → `text-red-400 bg-red-500/20 border-red-800`
- x → `text-zinc-400 bg-zinc-500/20 border-zinc-700`

Opacité selon statut :
- published → opacité pleine
- scheduled → `opacity-70`, border en tirets (`border-dashed`)
- draft → `opacity-40 italic`

Affichage : icône initiale plateforme (1 lettre : I / L / Y / X) + caption tronquée.

### `CalendarDay`

Props : `day: number`, `posts: CalendarPost[]`, `isSelected: boolean`, `isToday: boolean`, `onClick`

- Affiche le numéro du jour en haut à gauche
- Chips empilées verticalement (max 3 visibles, "+N" si plus)
- `isToday` → numéro entouré d'un cercle indigo
- `isSelected` → fond légèrement plus clair (`bg-zinc-800/60`)
- `onClick` → remonte le numéro du jour

### `CalendarGrid`

Props : `year`, `month`, `dayPosts: DayPosts`, `selectedDay`, `onSelectDay`

- CSS `grid grid-cols-7`
- Calcule le `firstDayOffset` (lundi = 0) pour le mois/année donnés
- Génère les cellules vides + les `CalendarDay` pour chaque jour du mois
- Hauteur fixe des cellules : `min-h-[80px]`

### `DayPanel`

Props : `day: number`, `month: number`, `year: number`, `posts: CalendarPost[]`, `onClose`

- Panneau fixe à droite, largeur `w-72`, hauteur `h-full`
- Animation slide-in : `translate-x-0` quand ouvert, `translate-x-full` quand fermé
- En-tête : date complète ("Vendredi 4 mai 2026") + bouton ✕
- Liste des posts : pour chaque post — badge plateforme + heure + caption complète + badge statut
- Fond `bg-[#141414] border-l border-zinc-800`
- Si `selectedDay === null` : panneau masqué (pas rendu)

---

## Hook `useCalendarData`

```ts
function useCalendarData(
  year: number,
  month: number,                        // 0-indexed (janvier = 0)
  platformFilter: CalendarPlatform | null
): DayPosts
```

- Filtre `calendarPosts[]` sur `year` + `month` + `platform` (si filtre actif)
- Groupe par numéro de jour → `Map<number, CalendarPost[]>`
- Trie les posts de chaque jour par `time` (heures croissantes, undefined en dernier)
- Wrapped dans `useMemo` — recompute seulement si year/month/filter changent

---

## Page `app/calendar/page.tsx`

```ts
// States
const [year, month] = ← initialisé au mois courant
const [platformFilter, setPlatformFilter] = useState<CalendarPlatform | null>(null)
const [selectedDay, setSelectedDay] = useState<number | null>(null)

// Navigation
onPrevMonth → décrémente month (gère year rollover : janvier → décembre année-1)
onNextMonth → incrémente month (gère year rollover)

// Sélection jour
onSelectDay(day) → si day === selectedDay, désélectionne (toggle) ; sinon sélectionne

// Layout
DashboardLayout
  ├── div flex (calendar + panel côte à côte)
  │    ├── div flex-1 (MonthHeader + CalendarGrid)
  │    └── DayPanel (si selectedDay !== null)
```

---

## Sécurité & confidentialité

- Mock data entièrement fictive — aucun nom réel, aucune URL, aucun token
- Captions génériques en français
- Pas de `console.log`

---

## Ce qui est remplacé

`app/calendar/page.tsx` entièrement réécrit.
`calendarEvents` dans `mock-data.ts` conservé (pas supprimé) — `EventStatus` reste utilisé dans l'ancien export.
`calendarPosts` est un nouveau dataset indépendant.

---

## Hors scope

- Drag & drop des posts entre jours
- Création de post depuis le calendrier
- Vue semaine / vue jour
- Intégration API réelle
