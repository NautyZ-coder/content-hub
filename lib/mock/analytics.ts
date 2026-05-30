// Legacy analytics data (used by Instagram page stats reference)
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

// Analytics dashboard data
export type Platform = "instagram" | "linkedin"

export type AnalyticsDataPoint = {
  date: string
  impressions: number
  reach: number
  engagementRate: number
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
  { id: "tp1",  platform: "instagram", caption: "Morning routine ✨ — les 5 habitudes qui ont changé ma productivité", impressions: 14200, likes: 1043, comments: 87, engagementRate: 7.9, date: "2025-09-12" },
  { id: "tp2",  platform: "linkedin",  caption: "5 leçons apprises en lançant mon premier projet SaaS en 90 jours", impressions: 9800, likes: 512, comments: 134, engagementRate: 6.6, date: "2025-10-03" },
  { id: "tp3",  platform: "instagram", caption: "New recipe drop 🍝 — pâtes crémeuses en 15 min chrono", impressions: 11500, likes: 932, comments: 76, engagementRate: 8.8, date: "2025-11-18" },
  { id: "tp4",  platform: "linkedin",  caption: "Comment j'organise ma semaine pour créer du contenu sans sacrifier mon travail principal", impressions: 8400, likes: 389, comments: 98, engagementRate: 5.8, date: "2025-12-07" },
  { id: "tp5",  platform: "instagram", caption: "Behind the scenes 📸 — une journée dans ma vie de créateur de contenu", impressions: 9200, likes: 701, comments: 55, engagementRate: 8.2, date: "2026-01-14" },
  { id: "tp6",  platform: "linkedin",  caption: "Anatomie d'un post LinkedIn à 10k impressions — ce que j'ai analysé sur 50 posts", impressions: 12100, likes: 634, comments: 201, engagementRate: 6.9, date: "2026-01-28" },
  { id: "tp7",  platform: "instagram", caption: "POV : tu commences le no-code en 2026 🚀 — par où commencer ?", impressions: 10300, likes: 845, comments: 112, engagementRate: 9.3, date: "2026-02-11" },
  { id: "tp8",  platform: "linkedin",  caption: "Retour sur 12 mois de freelance : chiffres, galères et victoires", impressions: 15600, likes: 891, comments: 267, engagementRate: 7.4, date: "2026-02-25" },
  { id: "tp9",  platform: "instagram", caption: "Ma stack d'outils pour gérer 2 plateformes social media en 5h/semaine", impressions: 8700, likes: 623, comments: 49, engagementRate: 7.7, date: "2026-03-15" },
  { id: "tp10", platform: "linkedin",  caption: "Ce que j'aurais voulu savoir avant de créer du contenu B2B sur LinkedIn", impressions: 11200, likes: 578, comments: 183, engagementRate: 6.8, date: "2026-03-29" },
  { id: "tp11", platform: "instagram", caption: "Carousel : les 7 types de posts qui génèrent le plus d'engagement en 2026", impressions: 13400, likes: 1102, comments: 94, engagementRate: 8.9, date: "2026-04-10" },
  { id: "tp12", platform: "linkedin",  caption: "3 frameworks de copywriting que j'utilise pour chaque post LinkedIn", impressions: 9100, likes: 445, comments: 156, engagementRate: 6.6, date: "2026-04-22" },
  { id: "tp13", platform: "instagram", caption: "Recette rapide 🥗 — bowl thaï en moins de 20 minutes", impressions: 7800, likes: 689, comments: 43, engagementRate: 9.4, date: "2026-05-04" },
  { id: "tp14", platform: "linkedin",  caption: "Pourquoi j'ai arrêté de mesurer mon succès en nombre d'abonnés", impressions: 10500, likes: 601, comments: 212, engagementRate: 7.7, date: "2026-05-16" },
  { id: "tp15", platform: "instagram", caption: "Le kit créatif que j'emmène partout 🎒 — setup minimaliste", impressions: 8200, likes: 734, comments: 61, engagementRate: 9.7, date: "2026-05-24" },
]
