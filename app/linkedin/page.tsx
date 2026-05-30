"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { KanbanColumn } from "@/components/linkedin/KanbanColumn"
import { PostModal } from "@/components/linkedin/PostModal"
import { Button } from "@/components/ui/button"
import { linkedInPosts } from "@/lib/mock-data"
import type { LinkedInPost, PostStatus } from "@/lib/mock-data"

type ColumnConfig = {
  status: PostStatus
  title: string
  icon: string
}

const COLUMNS: ColumnConfig[] = [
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
            <h2 className="text-lg font-semibold text-white mb-1">Content Board</h2>
            <p className="text-sm text-zinc-400">
              Gère et planifie tes posts LinkedIn.
            </p>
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
