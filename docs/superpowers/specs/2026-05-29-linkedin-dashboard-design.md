# LinkedIn Content Dashboard — Design Spec
**Date :** 2026-05-29
**Statut :** Approuvé

---

## Contexte

Page de gestion de contenu LinkedIn intégrée au dashboard existant (Next.js 16.2.6, shadcn/ui, dark mode permanent). Permet de visualiser et gérer les posts par statut sous forme de kanban, et d'en ajouter via une modal.

---

## Stack

Identique au projet existant :
- Next.js 16.2.6 (App Router)
- React 19 avec `useState` pour l'état local
- TypeScript 5
- Tailwind CSS v4
- shadcn/ui (Card, Badge, Button, Dialog)
- Lucide React

---

## Architecture

### Fichiers

```
/app/linkedin/page.tsx            ← "use client" — useState des posts, gestion modal

/components/linkedin/
  KanbanColumn.tsx                ← colonne kanban (titre + compteur + liste de cartes)
  PostCard.tsx                    ← carte d'un post (caption, type, date, delete)
  PostModal.tsx                   ← modal d'ajout (formulaire contrôlé)

/lib/mock-data.ts                 ← ajout linkedInPosts[] avec données initiales
```

### Types (ajoutés à `lib/mock-data.ts`)

```ts
export type PostType = "article" | "carousel" | "image" | "vidéo" | "texte"
export type PostStatus = "backlog" | "brouillon" | "programmé" | "publié"

export type LinkedInPost = {
  id: string
  caption: string
  type: PostType
  status: PostStatus
  scheduledFor?: string   // date ISO — présente si status = "programmé" | "publié"
  createdAt: string
}

export const linkedInPosts: LinkedInPost[] = [ /* 7-8 entrées mockées */ ]
```

### Flux de données

- `page.tsx` est le seul détenteur de `posts: LinkedInPost[]`
- Il passe `onDelete(id: string)` à chaque `PostCard` via `KanbanColumn`
- Il passe `onAdd(post: Omit<LinkedInPost, "id" | "createdAt">)` à `PostModal`
- Les composants enfants sont sans état — ils reçoivent données + callbacks uniquement

---

## UI & Layout

### Kanban board

```
Header : titre "LinkedIn" + bouton "+ Nouvelle idée" (aligné à droite)

┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ 💡 Backlog   │ │ ✏️ Brouillons │ │ 🕐 Programmés │ │ ✅ Publiés   │
│    (n)       │ │    (n)       │ │    (n)       │ │    (n)       │
│              │ │              │ │              │ │              │
│  [ PostCard ]│ │  [ PostCard ]│ │  [ PostCard ]│ │  [ PostCard ]│
│  [ PostCard ]│ │  [ PostCard ]│ │              │ │  [ PostCard ]│
│  [ PostCard ]│ │              │ │              │ │              │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

- Layout : `grid grid-cols-4 gap-4`, hauteur `h-[calc(100vh-8rem)]`
- Chaque colonne : `flex flex-col`, header fixe, liste `overflow-y-auto flex-1`
- Pas de drag-and-drop (phase 1)

### KanbanColumn

Props : `title`, `icon`, `count`, `posts[]`, `onDelete`

- Header : icône + titre + badge compteur
- Fond de colonne légèrement distinct du fond de page (`bg-zinc-900/50`)
- Séparateur visuel entre header et liste de cartes

### PostCard

Props : `post: LinkedInPost`, `onDelete`

Contenu :
- Badge type de post (coloré selon type)
- Caption tronquée à 3 lignes (`line-clamp-3`)
- Date si `scheduledFor` présent (format `DD MMM YYYY`)
- Bouton ✕ en haut à droite (discret, visible au hover)

Couleurs des badges type :
- article → blue
- carousel → violet
- image → pink
- vidéo → amber
- texte → zinc

### PostModal

Déclencheur : bouton "+ Nouvelle idée" dans le header de page.

Composant : `Dialog` shadcn/ui.

Champs du formulaire :
1. **Caption** — `<textarea>` requis, max 3000 caractères
2. **Type** — `<select>` : article | carousel | image | vidéo | texte
3. **Statut** — `<select>` : backlog | brouillon | programmé | publié
4. **Date de publication** — `<input type="date">`, affiché uniquement si statut = "programmé" ou "publié"

Validation : caption non vide. Pas d'autres validations en phase 1.

À la soumission : `onAdd()` appelé, modal fermée, post ajouté en tête de la colonne correspondante.

---

## Intégration dans le projet existant

- Ajouter l'entrée nav dans `components/layout/Sidebar.tsx` : route `/linkedin`, icône `Linkedin` de lucide-react (si absente, utiliser `Share2` en fallback)
- Ajouter les types et données mock dans `lib/mock-data.ts`
- Installer `@radix-ui/react-dialog` via `npx shadcn@latest add dialog` si pas déjà présent
- La page utilise `DashboardLayout` comme toutes les autres pages

---

## Hors scope (phase 1)

- Drag-and-drop entre colonnes
- Édition d'un post existant
- Persistance (localStorage, base de données)
- Filtres / recherche
- Intégration API LinkedIn
