"use client"

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts"
import type { ChartDataPoint } from "@/hooks/useAnalyticsData"

type SubscriberGrowthChartProps = { data: ChartDataPoint[] }

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
}
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1.5">{label}</p>
      <p style={{ color: "#34d399" }} className="flex gap-2">
        <span>Abonnés cumulés</span>
        <span className="font-semibold">+{payload[0]?.value?.toLocaleString("fr-FR")}</span>
      </p>
    </div>
  )
}

export function SubscriberGrowthChart({ data }: SubscriberGrowthChartProps) {
  const step = Math.max(1, Math.floor(data.length / Math.min(data.length, 7)))
  const ticks = data.filter((_, i) => i % step === 0).map((d) => d.date)
  return (
    <div className="bg-surface-card border border-zinc-800 rounded-lg p-4">
      <p className="text-sm font-medium text-zinc-200 mb-4">Croissance abonnés</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis dataKey="date" ticks={ticks} tickFormatter={formatDate} tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} width={36} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="newFollowers" name="Abonnés cumulés" stroke="#34d399" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#34d399" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
