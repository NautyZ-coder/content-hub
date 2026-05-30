import { CalendarDay } from "./CalendarDay"
import type { DayPosts } from "@/hooks/useCalendarData"

const DAYS_OF_WEEK = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]

type CalendarGridProps = {
  year: number
  month: number
  dayPosts: DayPosts
  selectedDay: number | null
  onSelectDay: (day: number) => void
}

export function CalendarGrid({ year, month, dayPosts, selectedDay, onSelectDay }: CalendarGridProps) {
  const today = new Date()
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month
  const todayDay = isCurrentMonth ? today.getDate() : -1

  const firstDayJS = new Date(year, month, 1).getDay()
  const firstDayOffset = (firstDayJS + 6) % 7

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  return (
    <div className="bg-surface-card border border-zinc-800 rounded-lg p-3">
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map((d) => (
          <div key={d} className="text-xs text-zinc-500 text-center py-1 font-medium">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOffset }).map((_, i) => (
          <div key={`empty-${i}`} className="min-h-[80px]" />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
          <CalendarDay
            key={day}
            day={day}
            posts={dayPosts.get(day) ?? []}
            isSelected={selectedDay === day}
            isToday={day === todayDay}
            onClick={onSelectDay}
          />
        ))}
      </div>
    </div>
  )
}
