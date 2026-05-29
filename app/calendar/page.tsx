import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Badge } from "@/components/ui/badge"
import { calendarEvents } from "@/lib/mock-data"
import type { EventStatus } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const DAYS_OF_WEEK = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]
const TOTAL_DAYS = 31
const FIRST_DAY_OFFSET = 4

const statusStyles: Record<EventStatus, string> = {
  published: "bg-emerald-500/20 text-emerald-400 border-emerald-800",
  scheduled: "bg-indigo-500/20 text-indigo-400 border-indigo-800",
  draft: "bg-zinc-500/20 text-zinc-400 border-zinc-700",
}

export default function CalendarPage() {
  const eventsByDay = Object.fromEntries(calendarEvents.map((e) => [e.day, e]))

  return (
    <DashboardLayout title="Content Calendar">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Mai 2026</h2>
          <p className="text-sm text-zinc-400">Planification de tes publications du mois.</p>
        </div>

        <div className="flex gap-3">
          <Badge variant="outline" className="text-emerald-400 border-emerald-800">Publié</Badge>
          <Badge variant="outline" className="text-indigo-400 border-indigo-800">Planifié</Badge>
          <Badge variant="outline" className="text-zinc-400 border-zinc-700">Brouillon</Badge>
        </div>

        <div className="bg-[#1a1a1a] border border-zinc-800 rounded-lg p-4">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS_OF_WEEK.map((d) => (
              <div key={d} className="text-xs text-zinc-500 text-center py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: FIRST_DAY_OFFSET }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((day) => {
              const event = eventsByDay[day]
              return (
                <div
                  key={day}
                  className={cn(
                    "min-h-[56px] rounded-md p-1.5 border",
                    event ? "border-zinc-700 bg-zinc-900/40" : "border-transparent"
                  )}
                >
                  <p className="text-xs text-zinc-400 mb-1">{day}</p>
                  {event && (
                    <p className={cn("text-[10px] px-1 py-0.5 rounded border truncate", statusStyles[event.status])}>
                      {event.caption}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
