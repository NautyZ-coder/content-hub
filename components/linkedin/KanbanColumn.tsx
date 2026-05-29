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
        <span className="text-base leading-none">{icon}</span>
        <span className="text-sm font-medium text-zinc-200">{title}</span>
        <span className="ml-auto text-xs font-medium bg-zinc-800 text-zinc-400 rounded-full px-2 py-0.5 tabular-nums">
          {posts.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 p-2 space-y-2">
        {posts.length === 0 ? (
          <p className="text-xs text-zinc-600 text-center py-8 select-none">Aucun post</p>
        ) : (
          posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={onDelete} />
          ))
        )}
      </div>
    </div>
  )
}
