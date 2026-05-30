import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { CalendarPost, CalendarPlatform, CalendarStatus } from "@/lib/mock-data"

const PLATFORM_STYLES: Record<CalendarPlatform, string> = {
  instagram: "bg-pink-500/20 text-pink-400 border-pink-800",
  linkedin:  "bg-blue-500/20 text-blue-400 border-blue-800",
  youtube:   "bg-red-500/20 text-red-400 border-red-800",
  x:         "bg-zinc-500/20 text-zinc-400 border-zinc-700",
}

const STATUS_STYLES: Record<CalendarStatus, string> = {
  published: "bg-emerald-500/20 text-emerald-400 border-emerald-800",
  scheduled: "bg-indigo-500/20 text-indigo-400 border-indigo-800",
  draft:     "bg-zinc-500/20 text-zinc-400 border-zinc-700",
}

const STATUS_LABEL: Record<CalendarStatus, string> = {
  published: "Publié",
  scheduled: "Planifié",
  draft:     "Brouillon",
}

type DayPanelProps = {
  day: number
  month: number
  year: number
  posts: CalendarPost[]
  onClose: () => void
}

export function DayPanel({ day, month, year, posts, onClose }: DayPanelProps) {
  const dateLabel = new Date(year, month, day).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="w-72 shrink-0 bg-surface-sidebar border-l border-zinc-800 flex flex-col h-full overflow-hidden">
      <div className="flex items-start justify-between gap-2 px-4 py-3 border-b border-zinc-800 shrink-0">
        <p className="text-sm font-medium text-white capitalize leading-snug">{dateLabel}</p>
        <button
          onClick={onClose}
          className="p-1 rounded text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors shrink-0"
          aria-label="Fermer"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {posts.length === 0 && (
          <p className="text-xs text-zinc-500 text-center py-6">Aucun post ce jour</p>
        )}
        {posts.map((post) => (
          <div key={post.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="outline" className={cn("text-xs", PLATFORM_STYLES[post.platform])}>
                {post.platform}
              </Badge>
              {post.time && (
                <span className="text-xs text-zinc-500 tabular-nums">{post.time}</span>
              )}
            </div>
            <p className="text-sm text-zinc-200 leading-snug">{post.caption}</p>
            <Badge variant="outline" className={cn("text-xs", STATUS_STYLES[post.status])}>
              {STATUS_LABEL[post.status]}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
