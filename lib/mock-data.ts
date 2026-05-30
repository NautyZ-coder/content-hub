// Instagram Manager
export const instagramStats = {
  followers: "12.4k",
  engagementRate: "4.2%",
  postsThisMonth: 8,
  reach: "48k",
}

export const recentPosts = [
  { id: 1, caption: "Morning routine ✨ #lifestyle", likes: 342, comments: 28, date: "2026-05-24" },
  { id: 2, caption: "New recipe drop 🍝 Save this!", likes: 891, comments: 64, date: "2026-05-21" },
  { id: 3, caption: "Behind the scenes 📸", likes: 215, comments: 19, date: "2026-05-18" },
]

export const scheduledPosts = [
  { id: 1, caption: "Product review coming soon...", scheduledFor: "2026-05-28 10:00" },
  { id: 2, caption: "Monthly wrap-up 🎯", scheduledFor: "2026-05-31 18:00" },
]

// Analytics
export const analyticsStats = {
  impressions: "124k",
  clicks: "3.2k",
  conversionRate: "2.6%",
  newFollowers: "+340",
}

export const impressionsData = [40, 65, 55, 80, 72, 90, 85, 110, 95, 120, 105, 124]

export const contentTypeData = [
  { label: "Reels", value: 45 },
  { label: "Photos", value: 30 },
  { label: "Stories", value: 15 },
  { label: "Carousels", value: 10 },
]

// Content Calendar (Mai 2026)
export type EventStatus = "published" | "scheduled" | "draft"

export const calendarEvents: { day: number; status: EventStatus; caption: string }[] = [
  { day: 3, status: "published", caption: "Monday motivation" },
  { day: 7, status: "published", caption: "Product feature" },
  { day: 10, status: "scheduled", caption: "Recipe tutorial" },
  { day: 14, status: "scheduled", caption: "Behind the scenes" },
  { day: 18, status: "draft", caption: "Weekly tips" },
  { day: 21, status: "scheduled", caption: "Collab post" },
  { day: 25, status: "draft", caption: "Q&A session" },
  { day: 28, status: "scheduled", caption: "Monthly recap" },
]

// Competitor Tracker
export type Trend = "up" | "down" | "neutral"

export const competitors: {
  name: string
  followers: string
  engagementRate: string
  lastPost: string
  trend: Trend
}[] = [
  { name: "@designstudio_co", followers: "48.2k", engagementRate: "3.8%", lastPost: "2 hours ago", trend: "up" },
  { name: "@creative_visuals", followers: "31.5k", engagementRate: "5.1%", lastPost: "1 day ago", trend: "up" },
  { name: "@minimal.life", followers: "89.3k", engagementRate: "2.3%", lastPost: "3 days ago", trend: "down" },
  { name: "@contenthub_", followers: "22.1k", engagementRate: "6.7%", lastPost: "5 hours ago", trend: "up" },
  { name: "@brandstory.ig", followers: "15.8k", engagementRate: "4.4%", lastPost: "2 days ago", trend: "neutral" },
]

// News Consolidator
export const newsArticles = [
  {
    id: 1,
    title: "Instagram déploie de nouveaux outils de planification pour les créateurs",
    source: "Social Media Today",
    date: "2026-05-26",
    summary: "Meta annonce une mise à jour majeure du Creator Studio avec des fonctionnalités avancées de scheduling.",
    tag: "Instagram",
  },
  {
    id: 2,
    title: "Les Reels génèrent 3x plus d'engagement que les posts classiques en 2026",
    source: "Later Blog",
    date: "2026-05-25",
    summary: "Une étude sur 10 000 comptes révèle que les Reels restent le format dominant pour la croissance organique.",
    tag: "Tendances",
  },
  {
    id: 3,
    title: "Comment l'algorithme Instagram favorise la consistance en 2026",
    source: "Hootsuite Blog",
    date: "2026-05-24",
    summary: "Les comptes publiant 4 à 7 fois par semaine voient leur portée augmenter de 40% selon la nouvelle étude.",
    tag: "Algorithme",
  },
  {
    id: 4,
    title: "TikTok vs Instagram Reels : la guerre du format court continue",
    source: "The Verge",
    date: "2026-05-23",
    summary: "Les créateurs partagent leurs stratégies cross-platform face à l'évolution des deux plateformes.",
    tag: "Marketing",
  },
  {
    id: 5,
    title: "Monétisation : Instagram teste les abonnements payants pour tous",
    source: "TechCrunch",
    date: "2026-05-22",
    summary: "Le programme de subscriptions jusqu'ici réservé aux États-Unis s'étend à l'Europe et à l'Asie.",
    tag: "Monétisation",
  },
]

// LinkedIn Content Manager

export type PostType = "article" | "carousel" | "image" | "vidéo" | "texte"
export type PostStatus = "backlog" | "brouillon" | "programmé" | "publié"

export type LinkedInPost = {
  id: string
  caption: string
  type: PostType
  status: PostStatus
  scheduledFor?: string
  createdAt: string
}

export const linkedInPosts: LinkedInPost[] = [
  {
    id: "1",
    caption: "5 erreurs que j'ai faites en lançant mon premier projet SaaS — et ce que j'aurais dû faire à la place.",
    type: "texte",
    status: "backlog",
    createdAt: "2026-05-20",
  },
  {
    id: "2",
    caption: "Le framework que j'utilise pour prioriser mes tâches chaque semaine. Simple, efficace, reproductible.",
    type: "carousel",
    status: "backlog",
    createdAt: "2026-05-21",
  },
  {
    id: "3",
    caption: "Pourquoi j'ai arrêté de mesurer ma productivité en heures travaillées.",
    type: "texte",
    status: "backlog",
    createdAt: "2026-05-22",
  },
  {
    id: "4",
    caption: "Retour sur 6 mois de création de contenu : ce qui a marché, ce qui n'a pas marché.",
    type: "article",
    status: "brouillon",
    createdAt: "2026-05-23",
  },
  {
    id: "5",
    caption: "Les 3 outils que j'utilise pour gérer mon contenu LinkedIn en moins d'1h par semaine.",
    type: "carousel",
    status: "brouillon",
    createdAt: "2026-05-24",
  },
  {
    id: "6",
    caption: "Comment j'ai structuré mon offre freelance pour passer de 0 à 5 clients en 3 mois.",
    type: "texte",
    status: "programmé",
    scheduledFor: "2026-06-02",
    createdAt: "2026-05-25",
  },
  {
    id: "7",
    caption: "Anatomie d'un post LinkedIn qui performe : ce que j'observe sur les 50 meilleurs posts de ma niche.",
    type: "carousel",
    status: "programmé",
    scheduledFor: "2026-06-05",
    createdAt: "2026-05-26",
  },
  {
    id: "8",
    caption: "La leçon la plus importante que m'a apprise le no-code : shipper vite, itérer souvent.",
    type: "texte",
    status: "publié",
    scheduledFor: "2026-05-15",
    createdAt: "2026-05-14",
  },
  {
    id: "9",
    caption: "Mes 4 sources d'inspiration pour créer du contenu chaque semaine sans tomber en panne d'idées.",
    type: "image",
    status: "publié",
    scheduledFor: "2026-05-19",
    createdAt: "2026-05-18",
  },
  {
    id: "10",
    caption: "Comment j'utilise Notion pour planifier 1 mois de contenu en 2 heures.",
    type: "vidéo",
    status: "publié",
    scheduledFor: "2026-05-23",
    createdAt: "2026-05-22",
  },
]

// ─── Analytics Dashboard ───────────────────────────────────────────────────

export type Platform = "instagram" | "linkedin"

export type AnalyticsDataPoint = {
  date: string           // "YYYY-MM-DD"
  impressions: number
  reach: number
  engagementRate: number // ex: 4.2 (pourcent)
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

// Génération déterministe (pas de Math.random → pas de problème d'hydratation)
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

export const analyticsTimeSeries: AnalyticsDataPoint[] = (() => {
  const data: AnalyticsDataPoint[] = []
  const start = new Date("2025-06-01")
  const platforms: Platform[] = ["instagram", "linkedin"]

  for (let day = 0; day < 365; day++) {
    const d = new Date(start)
    d.setDate(d.getDate() + day)
    const date = d.toISOString().split("T")[0]

    platforms.forEach((platform, pIdx) => {
      const seed = day * 2 + pIdx
      const base = platform === "instagram" ? 900 : 450
      const impressions = Math.floor(base + pseudoRandom(seed) * 400)
      const reach = Math.floor(impressions * (0.6 + pseudoRandom(seed + 100) * 0.2))
      const engagementRate = parseFloat((3 + pseudoRandom(seed + 200) * 4).toFixed(1))
      const newFollowers = Math.floor(3 + pseudoRandom(seed + 300) * 25)
      data.push({ date, impressions, reach, engagementRate, newFollowers, platform })
    })
  }
  return data
})()

export const analyticsTopPosts: AnalyticsTopPost[] = [
  { id: "tp1", platform: "instagram", caption: "Morning routine ✨ — les 5 habitudes qui ont changé ma productivité", impressions: 14200, likes: 1043, comments: 87, engagementRate: 7.9, date: "2025-09-12" },
  { id: "tp2", platform: "linkedin", caption: "5 leçons apprises en lançant mon premier projet SaaS en 90 jours", impressions: 9800, likes: 512, comments: 134, engagementRate: 6.6, date: "2025-10-03" },
  { id: "tp3", platform: "instagram", caption: "New recipe drop 🍝 — pâtes crémeuses en 15 min chrono", impressions: 11500, likes: 932, comments: 76, engagementRate: 8.8, date: "2025-11-18" },
  { id: "tp4", platform: "linkedin", caption: "Comment j'organise ma semaine pour créer du contenu sans sacrifier mon travail principal", impressions: 8400, likes: 389, comments: 98, engagementRate: 5.8, date: "2025-12-07" },
  { id: "tp5", platform: "instagram", caption: "Behind the scenes 📸 — une journée dans ma vie de créateur de contenu", impressions: 9200, likes: 701, comments: 55, engagementRate: 8.2, date: "2026-01-14" },
  { id: "tp6", platform: "linkedin", caption: "Anatomie d'un post LinkedIn à 10k impressions — ce que j'ai analysé sur 50 posts", impressions: 12100, likes: 634, comments: 201, engagementRate: 6.9, date: "2026-01-28" },
  { id: "tp7", platform: "instagram", caption: "POV : tu commences le no-code en 2026 🚀 — par où commencer ?", impressions: 10300, likes: 845, comments: 112, engagementRate: 9.3, date: "2026-02-11" },
  { id: "tp8", platform: "linkedin", caption: "Retour sur 12 mois de freelance : chiffres, galères et victoires", impressions: 15600, likes: 891, comments: 267, engagementRate: 7.4, date: "2026-02-25" },
  { id: "tp9", platform: "instagram", caption: "Ma stack d'outils pour gérer 2 plateformes social media en 5h/semaine", impressions: 8700, likes: 623, comments: 49, engagementRate: 7.7, date: "2026-03-15" },
  { id: "tp10", platform: "linkedin", caption: "Ce que j'aurais voulu savoir avant de créer du contenu B2B sur LinkedIn", impressions: 11200, likes: 578, comments: 183, engagementRate: 6.8, date: "2026-03-29" },
  { id: "tp11", platform: "instagram", caption: "Carousel : les 7 types de posts qui génèrent le plus d'engagement en 2026", impressions: 13400, likes: 1102, comments: 94, engagementRate: 8.9, date: "2026-04-10" },
  { id: "tp12", platform: "linkedin", caption: "3 frameworks de copywriting que j'utilise pour chaque post LinkedIn", impressions: 9100, likes: 445, comments: 156, engagementRate: 6.6, date: "2026-04-22" },
  { id: "tp13", platform: "instagram", caption: "Recette rapide 🥗 — bowl thaï en moins de 20 minutes", impressions: 7800, likes: 689, comments: 43, engagementRate: 9.4, date: "2026-05-04" },
  { id: "tp14", platform: "linkedin", caption: "Pourquoi j'ai arrêté de mesurer mon succès en nombre d'abonnés", impressions: 10500, likes: 601, comments: 212, engagementRate: 7.7, date: "2026-05-16" },
  { id: "tp15", platform: "instagram", caption: "Le kit créatif que j'emmène partout 🎒 — setup minimaliste", impressions: 8200, likes: 734, comments: 61, engagementRate: 9.7, date: "2026-05-24" },
]

// ─── Calendrier Éditorial ──────────────────────────────────────────────────

export type CalendarPlatform = "instagram" | "linkedin" | "youtube" | "x"
export type CalendarStatus = "published" | "scheduled" | "draft"

export type CalendarPost = {
  id: string
  date: string            // "YYYY-MM-DD"
  platform: CalendarPlatform
  status: CalendarStatus
  caption: string
  time?: string           // "HH:MM"
}

export const calendarPosts: CalendarPost[] = [
  // Avril 2026 (mois précédent)
  { id: "cp1",  date: "2026-04-03", platform: "instagram", status: "published", caption: "Recap de la semaine 🌿 #lifestyle", time: "10:00" },
  { id: "cp2",  date: "2026-04-07", platform: "linkedin",  status: "published", caption: "Les 3 habitudes qui ont transformé ma productivité", time: "09:00" },
  { id: "cp3",  date: "2026-04-07", platform: "instagram", status: "published", caption: "Monday motivation ✨", time: "08:00" },
  { id: "cp4",  date: "2026-04-14", platform: "youtube",   status: "published", caption: "Vlog : une semaine dans ma vie de créateur", time: "18:00" },
  { id: "cp5",  date: "2026-04-18", platform: "x",         status: "published", caption: "Thread : comment j'ai atteint 10k abonnés sans pub", time: "12:00" },
  { id: "cp6",  date: "2026-04-21", platform: "linkedin",  status: "published", caption: "Retour sur mon premier mois de freelance", time: "09:00" },
  { id: "cp7",  date: "2026-04-24", platform: "instagram", status: "published", caption: "New recipe drop 🍝 Save this!", time: "11:00" },
  { id: "cp8",  date: "2026-04-28", platform: "x",         status: "published", caption: "Unpopular opinion : le contenu court tue la profondeur", time: "16:00" },

  // Mai 2026 (mois courant)
  { id: "cp9",  date: "2026-05-02", platform: "instagram", status: "published", caption: "Behind the scenes 📸", time: "10:00" },
  { id: "cp10", date: "2026-05-05", platform: "linkedin",  status: "published", caption: "5 leçons apprises en 90 jours de création de contenu", time: "09:00" },
  { id: "cp11", date: "2026-05-05", platform: "youtube",   status: "published", caption: "Comment créer un studio home office pour 500€", time: "18:00" },
  { id: "cp12", date: "2026-05-09", platform: "instagram", status: "published", caption: "POV : tu commences le no-code 🚀", time: "11:00" },
  { id: "cp13", date: "2026-05-12", platform: "x",         status: "published", caption: "Le paradoxe de la visibilité sur les réseaux en 2026", time: "14:00" },
  { id: "cp14", date: "2026-05-12", platform: "linkedin",  status: "published", caption: "3 frameworks de copywriting pour LinkedIn", time: "09:00" },
  { id: "cp15", date: "2026-05-16", platform: "instagram", status: "published", caption: "Ma stack créative pour 2026 🎒", time: "10:00" },
  { id: "cp16", date: "2026-05-19", platform: "youtube",   status: "published", caption: "Vlog : jour dans ma vie de freelance", time: "18:00" },
  { id: "cp17", date: "2026-05-23", platform: "linkedin",  status: "published", caption: "Pourquoi j'ai arrêté de courir après les abonnés", time: "09:00" },
  { id: "cp18", date: "2026-05-26", platform: "instagram", status: "published", caption: "Carousel été 2026 ☀️ Save & share", time: "11:00" },
  { id: "cp19", date: "2026-05-28", platform: "x",         status: "scheduled", caption: "Thread : les outils no-code que j'utilise en 2026", time: "15:00" },
  { id: "cp20", date: "2026-05-30", platform: "instagram", status: "scheduled", caption: "Produit du mois — review honnête", time: "10:00" },
  { id: "cp21", date: "2026-05-30", platform: "linkedin",  status: "draft",     caption: "Bilan du mois de mai", time: "09:00" },

  // Juin 2026 (mois suivant)
  { id: "cp22", date: "2026-06-02", platform: "instagram", status: "scheduled", caption: "Nouvelle série de posts été 🌊", time: "10:00" },
  { id: "cp23", date: "2026-06-02", platform: "youtube",   status: "scheduled", caption: "Comment planifier 1 mois de contenu en 2h", time: "18:00" },
  { id: "cp24", date: "2026-06-05", platform: "linkedin",  status: "scheduled", caption: "Ce que j'ai appris en 6 mois sur LinkedIn", time: "09:00" },
  { id: "cp25", date: "2026-06-09", platform: "x",         status: "draft",     caption: "Thread : ma routine matinale productive", time: "08:00" },
  { id: "cp26", date: "2026-06-12", platform: "instagram", status: "draft",     caption: "Unboxing surprise de la semaine 📦", time: "11:00" },
  { id: "cp27", date: "2026-06-16", platform: "linkedin",  status: "scheduled", caption: "Anatomie d'un post viral : analyse de 50 posts", time: "09:00" },
  { id: "cp28", date: "2026-06-19", platform: "youtube",   status: "draft",     caption: "Vlog : premier meetup créateurs de Paris", time: "18:00" },
  { id: "cp29", date: "2026-06-23", platform: "instagram", status: "scheduled", caption: "Recap Juin — les moments forts", time: "10:00" },
  { id: "cp30", date: "2026-06-26", platform: "x",         status: "scheduled", caption: "Hot take : la quantité bat la qualité (et vice versa)", time: "14:00" },
]
