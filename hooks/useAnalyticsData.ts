import { useMemo } from "react"
import { analyticsTimeSeries, analyticsTopPosts } from "@/lib/mock-data"
import type { AnalyticsDataPoint } from "@/lib/mock-data"

export type DateRange = {
  from: string // "YYYY-MM-DD"
  to: string   // "YYYY-MM-DD"
}

export type KpiData = {
  totalImpressions: number
  totalReach: number
  avgEngagementRate: number
  totalNewFollowers: number
  impressionsDelta: number  // % vs période précédente
  reachDelta: number
  engagementDelta: number
  followersDelta: number
}

export type ChartDataPoint = {
  date: string
  impressions?: number
  reach?: number
  newFollowers?: number  // cumulatif dans subscriberSeries
  instagram?: number
  linkedin?: number
}

const FALLBACK_DAYS = 30

function getDefaultRange(): DateRange {
  const to = new Date().toISOString().split("T")[0]
  const from = new Date(Date.now() - FALLBACK_DAYS * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0]
  return { from, to }
}

function isValidRange(r: DateRange): boolean {
  return Boolean(r.from) && Boolean(r.to) && r.from <= r.to
}

function filterByRange(data: AnalyticsDataPoint[], from: string, to: string) {
  return data.filter((d) => d.date >= from && d.date <= to)
}

function computeBase(data: AnalyticsDataPoint[]) {
  if (data.length === 0) {
    return { totalImpressions: 0, totalReach: 0, avgEngagementRate: 0, totalNewFollowers: 0 }
  }
  const totalImpressions = data.reduce((s, d) => s + d.impressions, 0)
  const totalReach = data.reduce((s, d) => s + d.reach, 0)
  const avgEngagementRate =
    totalImpressions === 0
      ? 0
      : parseFloat(
          (
            data.reduce((s, d) => s + d.engagementRate * d.impressions, 0) /
            totalImpressions
          ).toFixed(1)
        )
  const totalNewFollowers = data.reduce((s, d) => s + d.newFollowers, 0)
  return { totalImpressions, totalReach, avgEngagementRate, totalNewFollowers }
}

function delta(current: number, prev: number): number {
  if (prev === 0) return 0
  return parseFloat((((current - prev) / prev) * 100).toFixed(1))
}

export function useAnalyticsData(dateRange: DateRange) {
  const range = isValidRange(dateRange) ? dateRange : getDefaultRange()

  return useMemo(() => {
    const currentData = filterByRange(analyticsTimeSeries, range.from, range.to)

    // Période précédente de même durée
    const durationMs =
      new Date(range.to).getTime() - new Date(range.from).getTime()
    const prevTo = new Date(new Date(range.from).getTime() - 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]
    const prevFrom = new Date(new Date(range.from).getTime() - durationMs - 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]
    const prevData = filterByRange(analyticsTimeSeries, prevFrom, prevTo)

    const cur = computeBase(currentData)
    const prev = computeBase(prevData)

    const kpis: KpiData = {
      ...cur,
      impressionsDelta: delta(cur.totalImpressions, prev.totalImpressions),
      reachDelta: delta(cur.totalReach, prev.totalReach),
      engagementDelta: delta(cur.avgEngagementRate, prev.avgEngagementRate),
      followersDelta: delta(cur.totalNewFollowers, prev.totalNewFollowers),
    }

    // Série impressions + portée (agrégé toutes plateformes par date)
    const impMap = new Map<string, ChartDataPoint>()
    for (const d of currentData) {
      const pt = impMap.get(d.date) ?? { date: d.date, impressions: 0, reach: 0 }
      pt.impressions = (pt.impressions ?? 0) + d.impressions
      pt.reach = (pt.reach ?? 0) + d.reach
      impMap.set(d.date, pt)
    }
    const impressionsSeries = Array.from(impMap.values()).sort((a, b) =>
      a.date.localeCompare(b.date)
    )

    // Série engagement par plateforme par date (moyenne si plusieurs entrées)
    const engAccum = new Map<string, { ig: number[]; li: number[] }>()
    for (const d of currentData) {
      const acc = engAccum.get(d.date) ?? { ig: [], li: [] }
      if (d.platform === "instagram") acc.ig.push(d.engagementRate)
      else acc.li.push(d.engagementRate)
      engAccum.set(d.date, acc)
    }
    const avg = (arr: number[]) =>
      arr.length === 0 ? undefined : parseFloat((arr.reduce((s, v) => s + v, 0) / arr.length).toFixed(1))
    const engagementSeries: ChartDataPoint[] = Array.from(engAccum.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, { ig, li }]) => ({
        date,
        ...(ig.length > 0 ? { instagram: avg(ig) } : {}),
        ...(li.length > 0 ? { linkedin: avg(li) } : {}),
      }))

    // Série abonnés cumulatifs
    const follMap = new Map<string, number>()
    for (const d of currentData) {
      follMap.set(d.date, (follMap.get(d.date) ?? 0) + d.newFollowers)
    }
    let cumulative = 0
    const subscriberSeries: ChartDataPoint[] = Array.from(follMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, n]) => {
        cumulative += n
        return { date, newFollowers: cumulative }
      })

    // Top 5 posts de la période
    const topPosts = analyticsTopPosts
      .filter((p) => p.date >= range.from && p.date <= range.to)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 5)

    return { kpis, impressionsSeries, engagementSeries, subscriberSeries, topPosts }
  }, [range.from, range.to])
}
