"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { MonthHeader } from "@/components/calendar/MonthHeader"
import { CalendarGrid } from "@/components/calendar/CalendarGrid"
import { DayPanel } from "@/components/calendar/DayPanel"
import { useCalendarData } from "@/hooks/useCalendarData"
import type { CalendarPlatform } from "@/lib/mock-data"

function getCurrentYearMonth() {
  const now = new Date()
  return { year: now.getFullYear(), month: now.getMonth() }
}

export default function CalendarPage() {
  const { year: initYear, month: initMonth } = getCurrentYearMonth()
  const [year, setYear] = useState(initYear)
  const [month, setMonth] = useState(initMonth)
  const [platformFilter, setPlatformFilter] = useState<CalendarPlatform | null>(null)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  const dayPosts = useCalendarData(year, month, platformFilter)

  function prevMonth() {
    if (month === 0) { setYear((y) => y - 1); setMonth(11) }
    else setMonth((m) => m - 1)
    setSelectedDay(null)
  }

  function nextMonth() {
    if (month === 11) { setYear((y) => y + 1); setMonth(0) }
    else setMonth((m) => m + 1)
    setSelectedDay(null)
  }

  function handleSelectDay(day: number) {
    setSelectedDay((prev) => (prev === day ? null : day))
  }

  return (
    <DashboardLayout title="Calendrier">
      <div className="flex gap-4 h-full min-h-0 overflow-hidden">
        <div className="flex-1 min-w-0">
          <MonthHeader
            year={year}
            month={month}
            platformFilter={platformFilter}
            onPrevMonth={prevMonth}
            onNextMonth={nextMonth}
            onFilterChange={(p) => {
              setPlatformFilter(p)
              setSelectedDay(null)
            }}
          />
          <CalendarGrid
            year={year}
            month={month}
            dayPosts={dayPosts}
            selectedDay={selectedDay}
            onSelectDay={handleSelectDay}
          />
        </div>

        {selectedDay !== null && (
          <DayPanel
            day={selectedDay}
            month={month}
            year={year}
            posts={dayPosts.get(selectedDay) ?? []}
            onClose={() => setSelectedDay(null)}
          />
        )}
      </div>
    </DashboardLayout>
  )
}
