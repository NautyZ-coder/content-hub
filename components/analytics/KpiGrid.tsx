import { KpiCard } from "./KpiCard"
import type { KpiData } from "@/hooks/useAnalyticsData"

type KpiGridProps = {
  kpis: KpiData
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return n.toLocaleString("fr-FR")
}

export function KpiGrid({ kpis }: KpiGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <KpiCard
        label="Impressions totales"
        value={formatNumber(kpis.totalImpressions)}
        delta={kpis.impressionsDelta}
        deltaLabel="vs période préc."
      />
      <KpiCard
        label="Portée totale"
        value={formatNumber(kpis.totalReach)}
        delta={kpis.reachDelta}
        deltaLabel="vs période préc."
      />
      <KpiCard
        label="Engagement moyen"
        value={`${kpis.avgEngagementRate}%`}
        delta={kpis.engagementDelta}
        deltaLabel="vs période préc."
      />
      <KpiCard
        label="Nouveaux abonnés"
        value={`+${formatNumber(kpis.totalNewFollowers)}`}
        delta={kpis.followersDelta}
        deltaLabel="vs période préc."
      />
    </div>
  )
}
