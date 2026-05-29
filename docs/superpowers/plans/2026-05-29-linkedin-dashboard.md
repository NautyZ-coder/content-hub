# LinkedIn Kanban Dashboard — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ajouter une page `/linkedin` au dashboard existant — kanban 4 colonnes (Backlog / Brouillons / Programmés / Publiés), état local React, modal d'ajout de post.

**Architecture:** `app/linkedin/page.tsx` (client component) détient tout l'état via `useState`. Il passe des callbacks `onDelete` / `onAdd` aux composants enfants dans `components/linkedin/`. Les composants enfants sont sans état — ils reçoivent données + callbacks uniquement.

**Tech Stack:** Next.js 16.2.6 App Router, React 19, TypeScript 5, Tailwind CSS v4, shadcn/ui (Card, Badge, Button, Dialog), Lucide React

---

## File Map

```
lib/mock-data.ts                      ← ajouter types + linkedInPosts[]
components/layout/Sidebar.tsx         ← ajouter nav item /linkedin
components/linkedin/
  PostCard.tsx                        ← carte d'un post
  KanbanColumn.tsx                    ← colonne du board
  PostModal.tsx                       ← modal d'ajout
app/linkedin/page.tsx                 ← page cliente avec useState
```

---

## Task 1 : Installer le composant Dialog

**Files:**
- Generate: `components/ui/dialog.tsx`

- [ ] **Step 1 : Installer Dialog via shadcn**

```bash
cd "/Users/brice/Documents/Claude/Projects/Dashboard content"
npx shadcn@latest add dialog
```

Expected : `components/ui/dialog.tsx` créé sans erreur.

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : aucune sortie (zéro erreur).

- [ ] **Step 3 : Commit**

```bash
git add components/ui/dialog.tsx
git commit -m "chore: add shadcn Dialog component"
```

---

## Task 2 : Types et données mock LinkedIn

**Files:**
- Modify: `lib/mock-data.ts`

- [ ] **Step 1 : Ajouter types et données à la fin de `lib/mock-data.ts`**

```ts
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
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : aucune erreur.

- [ ] **Step 3 : Commit**

```bash
git add lib/mock-data.ts
git commit -m "feat: add LinkedIn post types and mock data"
```

---

## Task 3 : Nav item dans la Sidebar

**Files:**
- Modify: `components/layout/Sidebar.tsx`

- [ ] **Step 1 : Ajouter l'import et l'entrée nav**

Ouvrir `components/layout/Sidebar.tsx`. Ajouter `Share2` aux imports lucide-react existants :

```ts
import {
  Camera,
  BarChart2,
  CalendarDays,
  Users,
  Newspaper,
  Share2,           // ← ajouter
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
```

Ajouter l'entrée dans `navItems` après `Newspaper` :

```ts
const navItems = [
  { href: "/instagram", label: "Instagram Manager", icon: Camera },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/calendar", label: "Content Calendar", icon: CalendarDays },
  { href: "/competitors", label: "Competitor Tracker", icon: Users },
  { href: "/news", label: "News Consolidator", icon: Newspaper },
  { href: "/linkedin", label: "LinkedIn", icon: Share2 },  // ← ajouter
]
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : aucune erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/layout/Sidebar.tsx
git commit -m "feat: add LinkedIn nav item to sidebar"
```

---

## Task 4 : Composant PostCard

**Files:**
- Create: `components/linkedin/PostCard.tsx`

- [ ] **Step 1 : Créer `components/linkedin/PostCard.tsx`**

```tsx
import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { LinkedInPost, PostType } from "@/lib/mock-data"

const typeStyles: Record<PostType, string> = {
  article: "bg-blue-500/20 text-blue-400 border-blue-800",
  carousel: "bg-violet-500/20 text-violet-400 border-violet-800",
  image: "bg-pink-500/20 text-pink-400 border-pink-800",
  vidéo: "bg-amber-500/20 text-amber-400 border-amber-800",
  texte: "bg-zinc-500/20 text-zinc-400 border-zinc-700",
}

type PostCardProps = {
  post: LinkedInPost
  onDelete: (id: string) => void
}

export function PostCard({ post, onDelete }: PostCardProps) {
  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 rounded-lg p-3 hover:border-zinc-700 transition-colors">
      <button
        onClick={() => onDelete(post.id)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-zinc-500 hover:text-white hover:bg-zinc-800"
        aria-label="Supprimer"
      >
        <X size={12} />
      </button>

      <p className={cn("text-sm text-zinc-200 leading-relaxed mb-3", "line-clamp-3")}>
        {post.caption}
      </p>

      <div className="flex items-center justify-between gap-2">
        <Badge variant="outline" className={cn("text-xs", typeStyles[post.type])}>
          {post.type}
        </Badge>
        {post.scheduledFor && (
          <span className="text-xs text-zinc-500 shrink-0">
            {new Date(post.scheduledFor).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : aucune erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/linkedin/PostCard.tsx
git commit -m "feat: add PostCard component for LinkedIn kanban"
```

---

## Task 5 : Composant KanbanColumn

**Files:**
- Create: `components/linkedin/KanbanColumn.tsx`

- [ ] **Step 1 : Créer `components/linkedin/KanbanColumn.tsx`**

```tsx
import type { ReactNode } from "react"
import type { LinkedInPost } from "@/lib/mock-data"
import { PostCard } from "./PostCard"

type KanbanColumnProps = {
  title: string
  icon: ReactNode
  posts: LinkedInPost[]
  onDelete: (id: string) => void
}

export function KanbanColumn({ title, icon, posts, onDelete }: KanbanColumnProps) {
  return (
    <div className="flex flex-col bg-zinc-900/50 border border-zinc-800 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-3 border-b border-zinc-800 shrink-0">
        <span className="text-base">{icon}</span>
        <span className="text-sm font-medium text-zinc-200">{title}</span>
        <span className="ml-auto text-xs font-medium bg-zinc-800 text-zinc-400 rounded-full px-2 py-0.5">
          {posts.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-0">
        {posts.length === 0 && (
          <p className="text-xs text-zinc-600 text-center py-6">Aucun post</p>
        )}
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : aucune erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/linkedin/KanbanColumn.tsx
git commit -m "feat: add KanbanColumn component"
```

---

## Task 6 : Composant PostModal

**Files:**
- Create: `components/linkedin/PostModal.tsx`

- [ ] **Step 1 : Créer `components/linkedin/PostModal.tsx`**

```tsx
"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { PostType, PostStatus, LinkedInPost } from "@/lib/mock-data"

type NewPost = Omit<LinkedInPost, "id" | "createdAt">

type PostModalProps = {
  open: boolean
  onClose: () => void
  onAdd: (post: NewPost) => void
}

const POST_TYPES: PostType[] = ["article", "carousel", "image", "vidéo", "texte"]
const POST_STATUSES: PostStatus[] = ["backlog", "brouillon", "programmé", "publié"]

export function PostModal({ open, onClose, onAdd }: PostModalProps) {
  const [caption, setCaption] = useState("")
  const [type, setType] = useState<PostType>("texte")
  const [status, setStatus] = useState<PostStatus>("backlog")
  const [scheduledFor, setScheduledFor] = useState("")

  const showDate = status === "programmé" || status === "publié"

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!caption.trim()) return

    onAdd({
      caption: caption.trim(),
      type,
      status,
      ...(showDate && scheduledFor ? { scheduledFor } : {}),
    })

    setCaption("")
    setType("texte")
    setStatus("backlog")
    setScheduledFor("")
    onClose()
  }

  const inputClass =
    "w-full bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500 transition-colors"

  const labelClass = "block text-xs font-medium text-zinc-400 mb-1"

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-[#1a1a1a] border-zinc-800 text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white">Nouvelle idée</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <label className={labelClass}>Caption</label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={4}
              maxLength={3000}
              placeholder="De quoi parle ce post ?"
              className={inputClass + " resize-none"}
              required
            />
            <p className="text-xs text-zinc-600 mt-1 text-right">{caption.length}/3000</p>
          </div>

          <div>
            <label className={labelClass}>Type de post</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as PostType)}
              className={inputClass}
            >
              {POST_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Statut</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as PostStatus)}
              className={inputClass}
            >
              {POST_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {showDate && (
            <div>
              <label className={labelClass}>Date de publication</label>
              <input
                type="date"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="text-zinc-400 hover:text-white"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={!caption.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              Ajouter
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : aucune erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/linkedin/PostModal.tsx
git commit -m "feat: add PostModal with controlled form"
```

---

## Task 7 : Page LinkedIn

**Files:**
- Create: `app/linkedin/page.tsx`

- [ ] **Step 1 : Créer `app/linkedin/page.tsx`**

```tsx
"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { KanbanColumn } from "@/components/linkedin/KanbanColumn"
import { PostModal } from "@/components/linkedin/PostModal"
import { Button } from "@/components/ui/button"
import { linkedInPosts } from "@/lib/mock-data"
import type { LinkedInPost, PostStatus } from "@/lib/mock-data"

const COLUMNS: { status: PostStatus; title: string; icon: string }[] = [
  { status: "backlog", title: "Backlog", icon: "💡" },
  { status: "brouillon", title: "Brouillons", icon: "✏️" },
  { status: "programmé", title: "Programmés", icon: "🕐" },
  { status: "publié", title: "Publiés", icon: "✅" },
]

export default function LinkedInPage() {
  const [posts, setPosts] = useState<LinkedInPost[]>(linkedInPosts)
  const [modalOpen, setModalOpen] = useState(false)

  function handleDelete(id: string) {
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }

  function handleAdd(newPost: Omit<LinkedInPost, "id" | "createdAt">) {
    const post: LinkedInPost = {
      ...newPost,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString().split("T")[0],
    }
    setPosts((prev) => [post, ...prev])
  }

  return (
    <DashboardLayout title="LinkedIn">
      <div className="flex flex-col h-full gap-4 overflow-hidden">
        <div className="flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-xl font-semibold text-white mb-1">Content Board</h2>
            <p className="text-sm text-zinc-400">Gère et planifie tes posts LinkedIn.</p>
          </div>
          <Button
            onClick={() => setModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2"
          >
            <Plus size={16} />
            Nouvelle idée
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-3 flex-1 min-h-0">
          {COLUMNS.map(({ status, title, icon }) => (
            <KanbanColumn
              key={status}
              title={title}
              icon={icon}
              posts={posts.filter((p) => p.status === status)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      <PostModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAdd}
      />
    </DashboardLayout>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : aucune erreur.

- [ ] **Step 3 : Commit**

```bash
git add app/linkedin/
git commit -m "feat: add LinkedIn kanban page with local state"
```

---

## Task 8 : Vérification finale

**Files:** aucun

- [ ] **Step 1 : Build de production**

```bash
npm run build
```

Expected : `✓ Compiled successfully`, route `/linkedin` listée, zéro erreur TypeScript.

- [ ] **Step 2 : Commit final si nécessaire**

```bash
git add .
git commit -m "chore: verify LinkedIn dashboard build"
```
