"use client"

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts"
import type { ChartDataPoint } from "@/hooks/useAnalyticsData"

type ImpressionsChartProps = { data: ChartDataPoint[] }

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
}
function formatK(value: number): string {
  return value >= 1000 ? `${(value / 1000).toFixed(0)}k` : String(value)
}
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1.5">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }} className="flex gap-2">
          <span>{entry.name}</span>
          <span className="font-semibold">{entry.value?.toLocaleString("fr-FR")}</span>
        </p>
      ))}
    </div>
  )
}

export function ImpressionsChart({ data }: ImpressionsChartProps) {
  const step = Math.max(1, Math.floor(data.length / Math.min(data.length, 7)))
  const ticks = data.filter((_, i) => i % step === 0).map((d) => d.date)
  return (
    <div className="bg-surface-card border border-zinc-800 rounded-lg p-4">
      <p className="text-sm font-medium text-zinc-200 mb-4">Impressions & Portée</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis dataKey="date" ticks={ticks} tickFormatter={formatDate} tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatK} tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} width={36} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: "11px", color: "#a1a1aa", paddingTop: "8px" }} />
          <Line type="monotone" dataKey="impressions" name="Impressions" stroke="#6366f1" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#6366f1" }} />
          <Line type="monotone" dataKey="reach" name="Portée" stroke="#8b5cf6" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#8b5cf6" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
