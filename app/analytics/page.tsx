import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { StatCard } from "@/components/shared/StatCard"
import { ChartPlaceholder } from "@/components/shared/ChartPlaceholder"
import { analyticsStats, impressionsData, contentTypeData } from "@/lib/mock-data"

export default function AnalyticsPage() {
  return (
    <DashboardLayout title="Analytics">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Performance</h2>
          <p className="text-sm text-zinc-400">Suivi de tes métriques clés sur les 30 derniers jours.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Impressions" value={analyticsStats.impressions} trend="up" trendLabel="+12%" />
          <StatCard label="Clics" value={analyticsStats.clicks} trend="up" trendLabel="+5%" />
          <StatCard label="Conversion" value={analyticsStats.conversionRate} trend="neutral" trendLabel="stable" />
          <StatCard label="Nouveaux abonnés" value={analyticsStats.newFollowers} trend="up" trendLabel="ce mois" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartPlaceholder title="Impressions — 30 derniers jours" data={impressionsData} />
          <ChartPlaceholder title="Répartition par type de contenu" data={contentTypeData.map((d) => d.value)} />
        </div>
      </div>
    </DashboardLayout>
  )
}
