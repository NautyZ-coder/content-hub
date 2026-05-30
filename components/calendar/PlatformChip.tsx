import { cn } from "@/lib/utils"
import type { CalendarPlatform, CalendarStatus } from "@/lib/mock-data"

const PLATFORM_STYLES: Record<CalendarPlatform, string> = {
  instagram: "bg-pink-500/20 text-pink-400 border-pink-800",
  linkedin:  "bg-blue-500/20 text-blue-400 border-blue-800",
  youtube:   "bg-red-500/20 text-red-400 border-red-800",
  x:         "bg-zinc-500/20 text-zinc-400 border-zinc-700",
}

const PLATFORM_LABEL: Record<CalendarPlatform, string> = {
  instagram: "I",
  linkedin:  "L",
  youtube:   "Y",
  x:         "X",
}

const STATUS_MODIFIER: Record<CalendarStatus, string> = {
  published: "",
  scheduled: "opacity-70 border-dashed",
  draft:     "opacity-40 italic",
}

type PlatformChipProps = {
  platform: CalendarPlatform
  status: CalendarStatus
  caption: string
}

export function PlatformChip({ platform, status, caption }: PlatformChipProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded border px-1 py-0.5 text-[10px] leading-none truncate",
        PLATFORM_STYLES[platform],
        STATUS_MODIFIER[status]
      )}
    >
      <span className="font-bold shrink-0">{PLATFORM_LABEL[platform]}</span>
      <span className="truncate">{caption}</span>
    </div>
  )
}
