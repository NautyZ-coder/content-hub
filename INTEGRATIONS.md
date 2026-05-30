# Connecter ses comptes au dashboard

Ce guide explique les deux approches pour remplacer les données mockées par de vraies données de tes comptes sociaux.

---

## Architecture sécurisée (les deux approches)

**Les tokens ne touchent jamais le frontend.** Toujours passer par des API Routes Next.js :

```
Browser  →  /app/api/instagram/route.ts  →  Instagram API
                      ↑
               Token stocké dans
               .env.local uniquement
```

---

## Approche A — Metricool API

Metricool agrège Instagram, LinkedIn, YouTube, X dans une seule API. Tu connectes tes comptes une fois dans Metricool, et tu interroges leur API depuis le dashboard.

### Prérequis

- Compte Metricool (payant)
- Un compte connecté sur Metricool

### Setup

**1. Récupérer ta clé API Metricool**

Metricool Dashboard → Paramètres → API → Générer une clé

**2. Ajouter la clé dans `.env.local`**

```bash
# .env.local (jamais commité — déjà dans .gitignore)
METRICOOL_API_KEY=ta_clé_ici
METRICOOL_USER_TOKEN=ton_token_ici
```

**3. Créer une API Route Next.js**

```ts
// app/api/analytics/route.ts
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const from = searchParams.get("from")
  const to = searchParams.get("to")

  const res = await fetch(
    `https://app.metricool.com/api/v2/analytics/overview?from=${from}&to=${to}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.METRICOOL_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  )

  if (!res.ok) return NextResponse.json({ error: "API error" }, { status: res.status })

  const data = await res.json()
  return NextResponse.json(data)
}
```

**4. Mettre à jour le hook**

Dans `hooks/useAnalyticsData.ts`, remplacer l'import mock par un fetch :

```ts
// Remplacer :
import { analyticsTimeSeries } from "@/lib/mock-data"

// Par :
const res = await fetch(`/api/analytics?from=${range.from}&to=${range.to}`)
const data = await res.json()
```

### Endpoints Metricool utiles

| Données | Endpoint |
|---|---|
| Vue d'ensemble | `GET /api/v2/analytics/overview` |
| Posts | `GET /api/v2/posts?network=instagram` |
| Métriques par post | `GET /api/v2/posts/{id}/metrics` |

---

## Approche B — APIs directes des plateformes

Connecte directement Instagram, YouTube, etc. sans passer par un intermédiaire.

### Instagram Graph API (recommandée en premier)

Gratuite. Requiert un compte Instagram **Business ou Creator**.

#### Prérequis

1. Compte Meta Developer : [developers.facebook.com](https://developers.facebook.com)
2. Créer une app (type "Business")
3. Activer le produit "Instagram Graph API"
4. Connecter ton compte Instagram Business

#### Obtenir un token (usage personnel)

1. Va sur [developers.facebook.com/tools/explorer](https://developers.facebook.com/tools/explorer)
2. Sélectionne ton app
3. Génère un **User Access Token** avec les permissions :
   - `instagram_basic`
   - `instagram_manage_insights`
   - `pages_show_list`
4. Échange-le contre un **Long-lived Token** (valable 60 jours) :

```bash
curl "https://graph.facebook.com/v19.0/oauth/access_token?grant_type=fb_exchange_token&client_id=APP_ID&client_secret=APP_SECRET&fb_exchange_token=SHORT_TOKEN"
```

#### Setup

**`.env.local`**

```bash
INSTAGRAM_ACCESS_TOKEN=ton_long_lived_token
INSTAGRAM_USER_ID=ton_user_id_numérique
```

**API Route**

```ts
// app/api/instagram/stats/route.ts
import { NextResponse } from "next/server"

export async function GET() {
  const userId = process.env.INSTAGRAM_USER_ID
  const token = process.env.INSTAGRAM_ACCESS_TOKEN

  const res = await fetch(
    `https://graph.facebook.com/v19.0/${userId}?fields=followers_count,media_count&access_token=${token}`
  )

  if (!res.ok) return NextResponse.json({ error: "API error" }, { status: res.status })

  return NextResponse.json(await res.json())
}
```

**Insights disponibles**

```ts
// Métriques du compte (28 derniers jours)
GET https://graph.facebook.com/v19.0/{userId}/insights
  ?metric=impressions,reach,follower_count
  &period=day
  &access_token={token}

// Métriques par post
GET https://graph.facebook.com/v19.0/{mediaId}/insights
  ?metric=impressions,reach,engagement
  &access_token={token}
```

#### Renouveler le token (tous les 60 jours)

```bash
curl "https://graph.facebook.com/v19.0/oauth/access_token?grant_type=fb_exchange_token&client_id=APP_ID&client_secret=APP_SECRET&fb_exchange_token=CURRENT_TOKEN"
```

> Automatiser ce renouvellement avec un cron ou un rappel calendrier.

---

### YouTube Data API

Gratuite avec quotas généreux (10 000 unités/jour).

#### Setup

1. [console.cloud.google.com](https://console.cloud.google.com) → Créer un projet
2. Activer "YouTube Data API v3"
3. Créer des identifiants → Clé API

**`.env.local`**

```bash
YOUTUBE_API_KEY=ta_clé_google
YOUTUBE_CHANNEL_ID=ton_channel_id
```

**API Route**

```ts
// app/api/youtube/stats/route.ts
import { NextResponse } from "next/server"

export async function GET() {
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${process.env.YOUTUBE_CHANNEL_ID}&key=${process.env.YOUTUBE_API_KEY}`
  )
  return NextResponse.json(await res.json())
}
```

---

### LinkedIn API

Accès limité pour les particuliers. Requiert une validation de l'app par LinkedIn.

**Ce qui est accessible** sans validation :
- Profil de base (`/v2/me`)
- Posts publiés (`/v2/ugcPosts`)

**Ce qui requiert validation** (Marketing Developer Platform) :
- Impressions et analytics de posts
- Métriques de pages

> Pour un usage personnel basique, l'API LinkedIn est utile mais limitée. Priorise Instagram et YouTube pour les analytics.

---

### X (Twitter) API

Le tier gratuit est très restrictif (500 requêtes/mois en écriture, lecture limitée).

> Recommandation : ne pas intégrer X à moins d'avoir un besoin spécifique. Les quotas gratuits sont insuffisants pour un dashboard en temps réel.

---

## Ordre d'intégration recommandé

1. **Instagram Graph API** — gratuit, données riches, bien documenté
2. **YouTube Data API** — gratuit, simple à setup
3. **Metricool** — si tu veux tout centraliser sans gérer plusieurs tokens
4. **LinkedIn** — si tu as besoin d'analytics précis (validation requise)
5. **X** — uniquement si usage intensif (tier payant)

---

## Remplacer les mocks par des vraies données

Le dashboard est conçu pour que ce remplacement ne touche que les hooks et les API routes — les composants UI n'ont pas à changer.

```
lib/mock/               ← remplacer par des appels API dans les hooks
hooks/useAnalyticsData.ts  ← pointer vers /api/analytics
hooks/useCalendarData.ts   ← pointer vers /api/posts
app/api/               ← créer les routes proxy ici
.env.local             ← stocker tous les tokens ici
```
