"use client"

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts"
import type { ChartDataPoint } from "@/hooks/useAnalyticsData"

type EngagementChartProps = { data: ChartDataPoint[] }

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
}
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1.5">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }} className="flex gap-2">
          <span>{entry.name}</span>
          <span className="font-semibold">{entry.value?.toFixed(1)}%</span>
        </p>
      ))}
    </div>
  )
}

export function EngagementChart({ data }: EngagementChartProps) {
  const step = Math.max(1, Math.floor(data.length / Math.min(data.length, 7)))
  const ticks = data.filter((_, i) => i % step === 0).map((d) => d.date)
  return (
    <div className="bg-surface-card border border-zinc-800 rounded-lg p-4">
      <p className="text-sm font-medium text-zinc-200 mb-4">Engagement par plateforme</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barSize={6}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis dataKey="date" ticks={ticks} tickFormatter={formatDate} tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => `${v}%`} tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} width={36} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: "11px", color: "#a1a1aa", paddingTop: "8px" }} />
          <Bar dataKey="instagram" name="Instagram" fill="#f472b6" radius={[2, 2, 0, 0]} />
          <Bar dataKey="linkedin" name="LinkedIn" fill="#60a5fa" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
