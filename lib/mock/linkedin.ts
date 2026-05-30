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
