import { cn } from "@/lib/utils"
import { PlatformChip } from "./PlatformChip"
import type { CalendarPost } from "@/lib/mock-data"

const MAX_VISIBLE = 3

type CalendarDayProps = {
  day: number
  posts: CalendarPost[]
  isSelected: boolean
  isToday: boolean
  onClick: (day: number) => void
}

export function CalendarDay({ day, posts, isSelected, isToday, onClick }: CalendarDayProps) {
  const visible = posts.slice(0, MAX_VISIBLE)
  const overflow = posts.length - MAX_VISIBLE

  return (
    <div
      onClick={() => onClick(day)}
      className={cn(
        "min-h-[80px] rounded-md p-1.5 border cursor-pointer transition-colors",
        isSelected
          ? "border-zinc-600 bg-zinc-800/60"
          : posts.length > 0
          ? "border-zinc-800 bg-zinc-900/30 hover:bg-zinc-800/40"
          : "border-transparent hover:bg-zinc-900/20"
      )}
    >
      <div className="flex items-center justify-between mb-1">
        <span
          className={cn(
            "text-xs w-5 h-5 flex items-center justify-center rounded-full",
            isToday
              ? "bg-indigo-600 text-white font-semibold"
              : "text-zinc-400"
          )}
        >
          {day}
        </span>
      </div>

      <div className="space-y-0.5">
        {visible.map((post) => (
          <PlatformChip
            key={post.id}
            platform={post.platform}
            status={post.status}
            caption={post.caption}
          />
        ))}
        {overflow > 0 && (
          <p className="text-[10px] text-zinc-500 pl-1">+{overflow} autre{overflow > 1 ? "s" : ""}</p>
        )}
      </div>
    </div>
  )
}
