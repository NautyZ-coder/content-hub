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

      <p className={cn("text-sm text-zinc-200 leading-relaxed mb-3 pr-6", "line-clamp-3")}>
        {post.caption}
      </p>

      <div className="flex items-center justify-between gap-2">
        <Badge variant="outline" className={cn("text-xs shrink-0", typeStyles[post.type])}>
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
