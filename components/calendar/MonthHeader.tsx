import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CalendarPlatform } from "@/lib/mock-data"

const PLATFORMS: { key: CalendarPlatform; label: string }[] = [
  { key: "instagram", label: "Instagram" },
  { key: "linkedin",  label: "LinkedIn" },
  { key: "youtube",   label: "YouTube" },
  { key: "x",         label: "X" },
]

type MonthHeaderProps = {
  year: number
  month: number
  platformFilter: CalendarPlatform | null
  onPrevMonth: () => void
  onNextMonth: () => void
  onFilterChange: (platform: CalendarPlatform | null) => void
}

export function MonthHeader({
  year,
  month,
  platformFilter,
  onPrevMonth,
  onNextMonth,
  onFilterChange,
}: MonthHeaderProps) {
  const title = new Date(year, month, 1).toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  })

  const btnBase = "px-3 py-1 rounded-md text-xs font-medium transition-colors"
  const btnActive = "bg-indigo-600 text-white"
  const btnInactive = "text-zinc-400 hover:text-white hover:bg-zinc-800"

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
      <div className="flex items-center gap-3">
        <button
          onClick={onPrevMonth}
          className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          aria-label="Mois précédent"
        >
          <ChevronLeft size={16} />
        </button>
        <h2 className="text-base font-semibold text-white capitalize min-w-[140px] text-center">
          {title}
        </h2>
        <button
          onClick={onNextMonth}
          className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          aria-label="Mois suivant"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
        <button
          onClick={() => onFilterChange(null)}
          className={cn(btnBase, platformFilter === null ? btnActive : btnInactive)}
        >
          Tous
        </button>
        {PLATFORMS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onFilterChange(platformFilter === key ? null : key)}
            className={cn(btnBase, platformFilter === key ? btnActive : btnInactive)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
