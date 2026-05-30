import type { Trend } from "./types"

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
