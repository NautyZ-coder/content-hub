import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Trend } from "@/lib/mock-data"

type StatCardProps = {
  label: string
  value: string | number
  trend?: Trend
  trendLabel?: string
}

const trendConfig: Record<Trend, { icon: typeof TrendingUp; className: string }> = {
  up: { icon: TrendingUp, className: "text-emerald-400" },
  down: { icon: TrendingDown, className: "text-red-400" },
  neutral: { icon: Minus, className: "text-zinc-400" },
}

export function StatCard({ label, value, trend, trendLabel }: StatCardProps) {
  const config = trend ? trendConfig[trend] : null
  const TrendIcon = config?.icon

  return (
    <Card className="bg-surface-card border-zinc-800">
      <CardContent className="pt-6">
        <p className="text-xs font-medium text-zinc-400 mb-1">{label}</p>
        <p className="text-2xl font-semibold text-white">{value}</p>
        {config && TrendIcon && trendLabel && (
          <div className={cn("flex items-center gap-1 mt-2 text-xs", config.className)}>
            <TrendIcon size={12} />
            <span>{trendLabel}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
