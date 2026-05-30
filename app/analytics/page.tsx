"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { DateRangePicker } from "@/components/analytics/DateRangePicker"
import { KpiGrid } from "@/components/analytics/KpiGrid"
import { ImpressionsChart } from "@/components/analytics/ImpressionsChart"
import { EngagementChart } from "@/components/analytics/EngagementChart"
import { SubscriberGrowthChart } from "@/components/analytics/SubscriberGrowthChart"
import { TopPostsTable } from "@/components/analytics/TopPostsTable"
import { useAnalyticsData } from "@/hooks/useAnalyticsData"
import type { DateRange } from "@/hooks/useAnalyticsData"

function getDefaultRange(): DateRange {
  const to = new Date().toISOString().split("T")[0]
  const from = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0]
  return { from, to }
}

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>(getDefaultRange())
  const { kpis, impressionsSeries, engagementSeries, subscriberSeries, topPosts } =
    useAnalyticsData(dateRange)

  return (
    <DashboardLayout title="Analytics">
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-xl font-semibold text-white mb-1">Performance</h2>
            <p className="text-sm text-zinc-400">
              Métriques agrégées — Instagram &amp; LinkedIn.
            </p>
          </div>
          <DateRangePicker value={dateRange} onChange={setDateRange} />
        </div>

        <KpiGrid kpis={kpis} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ImpressionsChart data={impressionsSeries} />
          <SubscriberGrowthChart data={subscriberSeries} />
        </div>

        <EngagementChart data={engagementSeries} />

        <TopPostsTable posts={topPosts} />
      </div>
    </DashboardLayout>
  )
}
