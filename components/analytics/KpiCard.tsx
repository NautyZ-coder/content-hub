import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

type KpiCardProps = {
  label: string
  value: string
  delta: number
  deltaLabel?: string
}

export function KpiCard({ label, value, delta, deltaLabel }: KpiCardProps) {
  const isUp = delta > 0
  const isDown = delta < 0
  const trendColor = isUp
    ? "text-emerald-400"
    : isDown
    ? "text-red-400"
    : "text-zinc-400"
  const TrendIcon = isUp ? TrendingUp : isDown ? TrendingDown : Minus
  const sign = isUp ? "+" : ""

  return (
    <div className="bg-surface-card border border-zinc-800 rounded-lg p-4">
      <p className="text-xs font-medium text-zinc-400 mb-2">{label}</p>
      <p className="text-2xl font-semibold text-white tabular-nums">{value}</p>
      <div className={cn("flex items-center gap-1 mt-2 text-xs", trendColor)}>
        <TrendIcon size={12} />
        <span>
          {sign}{delta}%{deltaLabel ? ` ${deltaLabel}` : ""}
        </span>
      </div>
    </div>
  )
}
