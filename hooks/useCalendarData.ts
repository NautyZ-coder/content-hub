import { useMemo } from "react"
import { calendarPosts } from "@/lib/mock-data"
import type { CalendarPlatform, CalendarPost } from "@/lib/mock-data"

export type { CalendarPlatform }
export type DayPosts = Map<number, CalendarPost[]>

export function useCalendarData(
  year: number,
  month: number,               // 0-indexed : janvier = 0, décembre = 11
  platformFilter: CalendarPlatform | null
): DayPosts {
  return useMemo(() => {
    const monthStr = String(month + 1).padStart(2, "0")
    const prefix = `${year}-${monthStr}-`

    const filtered = calendarPosts.filter((p) => {
      if (!p.date.startsWith(prefix)) return false
      if (platformFilter !== null && p.platform !== platformFilter) return false
      return true
    })

    const map = new Map<number, CalendarPost[]>()
    for (const post of filtered) {
      const day = parseInt(post.date.slice(8, 10), 10)
      const existing = map.get(day) ?? []
      existing.push(post)
      map.set(day, existing)
    }

    for (const [day, posts] of map) {
      map.set(
        day,
        posts.sort((a, b) => {
          if (!a.time && !b.time) return 0
          if (!a.time) return 1
          if (!b.time) return -1
          return a.time.localeCompare(b.time)
        })
      )
    }

    return map
  }, [year, month, platformFilter])
}
