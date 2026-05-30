// Legacy calendar data (kept for reference)
export type EventStatus = "published" | "scheduled" | "draft"

export const calendarEvents: { day: number; status: EventStatus; caption: string }[] = [
  { day: 3,  status: "published", caption: "Monday motivation" },
  { day: 7,  status: "published", caption: "Product feature" },
  { day: 10, status: "scheduled", caption: "Recipe tutorial" },
  { day: 14, status: "scheduled", caption: "Behind the scenes" },
  { day: 18, status: "draft",     caption: "Weekly tips" },
  { day: 21, status: "scheduled", caption: "Collab post" },
  { day: 25, status: "draft",     caption: "Q&A session" },
  { day: 28, status: "scheduled", caption: "Monthly recap" },
]

// Editorial calendar data
export type CalendarPlatform = "instagram" | "linkedin" | "youtube" | "x"
export type CalendarStatus = "published" | "scheduled" | "draft"

export type CalendarPost = {
  id: string
  date: string
  platform: CalendarPlatform
  status: CalendarStatus
  caption: string
  time?: string
}

export const calendarPosts: CalendarPost[] = [
  { id: "cp1",  date: "2026-04-03", platform: "instagram", status: "published", caption: "Recap de la semaine 🌿 #lifestyle", time: "10:00" },
  { id: "cp2",  date: "2026-04-07", platform: "linkedin",  status: "published", caption: "Les 3 habitudes qui ont transformé ma productivité", time: "09:00" },
  { id: "cp3",  date: "2026-04-07", platform: "instagram", status: "published", caption: "Monday motivation ✨", time: "08:00" },
  { id: "cp4",  date: "2026-04-14", platform: "youtube",   status: "published", caption: "Vlog : une semaine dans ma vie de créateur", time: "18:00" },
  { id: "cp5",  date: "2026-04-18", platform: "x",         status: "published", caption: "Thread : comment j'ai atteint 10k abonnés sans pub", time: "12:00" },
  { id: "cp6",  date: "2026-04-21", platform: "linkedin",  status: "published", caption: "Retour sur mon premier mois de freelance", time: "09:00" },
  { id: "cp7",  date: "2026-04-24", platform: "instagram", status: "published", caption: "New recipe drop 🍝 Save this!", time: "11:00" },
  { id: "cp8",  date: "2026-04-28", platform: "x",         status: "published", caption: "Unpopular opinion : le contenu court tue la profondeur", time: "16:00" },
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
