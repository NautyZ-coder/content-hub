import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { competitors } from "@/lib/mock-data"
import type { Trend } from "@/lib/mock-data"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const trendConfig: Record<Trend, { icon: typeof TrendingUp; className: string }> = {
  up: { icon: TrendingUp, className: "text-emerald-400" },
  down: { icon: TrendingDown, className: "text-red-400" },
  neutral: { icon: Minus, className: "text-zinc-400" },
}

export default function CompetitorsPage() {
  return (
    <DashboardLayout title="Competitor Tracker">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">Suivi concurrents</h2>
          <p className="text-sm text-zinc-400">Surveille les performances de tes concurrents Instagram.</p>
        </div>

        <div className="bg-surface-card border border-zinc-800 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left text-xs text-zinc-400 font-medium px-4 py-3">Compte</th>
                <th className="text-right text-xs text-zinc-400 font-medium px-4 py-3">Followers</th>
                <th className="text-right text-xs text-zinc-400 font-medium px-4 py-3">Engagement</th>
                <th className="text-right text-xs text-zinc-400 font-medium px-4 py-3">Dernier post</th>
                <th className="text-right text-xs text-zinc-400 font-medium px-4 py-3">Tendance</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c, i) => {
                const { icon: TrendIcon, className } = trendConfig[c.trend]
                return (
                  <tr key={i} className="border-b border-zinc-800 last:border-0">
                    <td className="px-4 py-3 text-sm font-medium text-white">{c.name}</td>
                    <td className="px-4 py-3 text-sm text-zinc-300 text-right">{c.followers}</td>
                    <td className="px-4 py-3 text-sm text-zinc-300 text-right">{c.engagementRate}</td>
                    <td className="px-4 py-3 text-sm text-zinc-400 text-right">{c.lastPost}</td>
                    <td className="px-4 py-3 text-right">
                      <TrendIcon size={16} className={cn("inline", className)} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
