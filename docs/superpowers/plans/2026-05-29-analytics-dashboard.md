# Analytics Dashboard — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refondre la page `/analytics` avec de vrais graphiques Recharts, un date picker (presets + custom range), des KPIs calculés dynamiquement avec deltas, et un tableau top posts.

**Architecture:** Un hook `useAnalyticsData(dateRange)` isole toute la logique (validation, filtrage, calcul KPIs + deltas, construction des séries Recharts). La page reste fine — elle détient uniquement l'état `dateRange` et passe les données aux composants présentationnels de `components/analytics/`.

**Tech Stack:** Next.js 16.2.6 App Router, React 19, TypeScript 5, Tailwind CSS v4, shadcn/ui, Recharts

---

## File Map

```
lib/mock-data.ts                              ← ajouter Platform, AnalyticsDataPoint, AnalyticsTopPost + données
hooks/useAnalyticsData.ts                     ← créer : logique filtrage + KPIs + séries (DateRange exporté ici)
components/analytics/KpiCard.tsx              ← carte KPI individuelle
components/analytics/KpiGrid.tsx              ← grille 4 KpiCard
components/analytics/DateRangePicker.tsx      ← presets 7j/30j/90j/12m + inputs date custom
components/analytics/ImpressionsChart.tsx     ← LineChart impressions + portée
components/analytics/EngagementChart.tsx      ← BarChart engagement par plateforme
components/analytics/SubscriberGrowthChart.tsx← LineChart abonnés cumulatifs
components/analytics/TopPostsTable.tsx        ← tableau top 5 posts
app/analytics/page.tsx                        ← réécrire : "use client", useState dateRange, orchestration
```

---

## Task 1 : Installer Recharts

**Files:**
- Modify: `package.json` (via npm)

- [ ] **Step 1 : Installer recharts**

```bash
cd "/Users/brice/Documents/Claude/Projects/Dashboard content"
npm install recharts --legacy-peer-deps
```

Expected : `recharts` apparaît dans `node_modules/`, pas d'erreur fatale (warnings de peer deps React 19 sont acceptables).

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: install recharts"
```

---

## Task 2 : Types + données mock

**Files:**
- Modify: `lib/mock-data.ts` (append à la fin)

- [ ] **Step 1 : Ajouter types + mock data à la fin de `lib/mock-data.ts`**

```ts
// ─── Analytics Dashboard ───────────────────────────────────────────────────

export type Platform = "instagram" | "linkedin"

export type AnalyticsDataPoint = {
  date: string           // "YYYY-MM-DD"
  impressions: number
  reach: number
  engagementRate: number // ex: 4.2 (pourcent)
  newFollowers: number
  platform: Platform
}

export type AnalyticsTopPost = {
  id: string
  platform: Platform
  caption: string
  impressions: number
  likes: number
  comments: number
  engagementRate: number
  date: string
}

// Génération déterministe (pas de Math.random → pas de problème d'hydratation)
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

export const analyticsTimeSeries: AnalyticsDataPoint[] = (() => {
  const data: AnalyticsDataPoint[] = []
  const start = new Date("2025-06-01")
  const platforms: Platform[] = ["instagram", "linkedin"]

  for (let day = 0; day < 365; day++) {
    const d = new Date(start)
    d.setDate(d.getDate() + day)
    const date = d.toISOString().split("T")[0]

    platforms.forEach((platform, pIdx) => {
      const seed = day * 2 + pIdx
      const base = platform === "instagram" ? 900 : 450
      const impressions = Math.floor(base + pseudoRandom(seed) * 400)
      const reach = Math.floor(impressions * (0.6 + pseudoRandom(seed + 100) * 0.2))
      const engagementRate = parseFloat((3 + pseudoRandom(seed + 200) * 4).toFixed(1))
      const newFollowers = Math.floor(3 + pseudoRandom(seed + 300) * 25)
      data.push({ date, impressions, reach, engagementRate, newFollowers, platform })
    })
  }
  return data
})()

export const analyticsTopPosts: AnalyticsTopPost[] = [
  { id: "tp1", platform: "instagram", caption: "Morning routine ✨ — les 5 habitudes qui ont changé ma productivité", impressions: 14200, likes: 1043, comments: 87, engagementRate: 7.9, date: "2025-09-12" },
  { id: "tp2", platform: "linkedin", caption: "5 leçons apprises en lançant mon premier projet SaaS en 90 jours", impressions: 9800, likes: 512, comments: 134, engagementRate: 6.6, date: "2025-10-03" },
  { id: "tp3", platform: "instagram", caption: "New recipe drop 🍝 — pâtes crémeuses en 15 min chrono", impressions: 11500, likes: 932, comments: 76, engagementRate: 8.8, date: "2025-11-18" },
  { id: "tp4", platform: "linkedin", caption: "Comment j'organise ma semaine pour créer du contenu sans sacrifier mon travail principal", impressions: 8400, likes: 389, comments: 98, engagementRate: 5.8, date: "2025-12-07" },
  { id: "tp5", platform: "instagram", caption: "Behind the scenes 📸 — une journée dans ma vie de créateur de contenu", impressions: 9200, likes: 701, comments: 55, engagementRate: 8.2, date: "2026-01-14" },
  { id: "tp6", platform: "linkedin", caption: "Anatomie d'un post LinkedIn à 10k impressions — ce que j'ai analysé sur 50 posts", impressions: 12100, likes: 634, comments: 201, engagementRate: 6.9, date: "2026-01-28" },
  { id: "tp7", platform: "instagram", caption: "POV : tu commences le no-code en 2026 🚀 — par où commencer ?", impressions: 10300, likes: 845, comments: 112, engagementRate: 9.3, date: "2026-02-11" },
  { id: "tp8", platform: "linkedin", caption: "Retour sur 12 mois de freelance : chiffres, galères et victoires", impressions: 15600, likes: 891, comments: 267, engagementRate: 7.4, date: "2026-02-25" },
  { id: "tp9", platform: "instagram", caption: "Ma stack d'outils pour gérer 2 plateformes social media en 5h/semaine", impressions: 8700, likes: 623, comments: 49, engagementRate: 7.7, date: "2026-03-15" },
  { id: "tp10", platform: "linkedin", caption: "Ce que j'aurais voulu savoir avant de créer du contenu B2B sur LinkedIn", impressions: 11200, likes: 578, comments: 183, engagementRate: 6.8, date: "2026-03-29" },
  { id: "tp11", platform: "instagram", caption: "Carousel : les 7 types de posts qui génèrent le plus d'engagement en 2026", impressions: 13400, likes: 1102, comments: 94, engagementRate: 8.9, date: "2026-04-10" },
  { id: "tp12", platform: "linkedin", caption: "3 frameworks de copywriting que j'utilise pour chaque post LinkedIn", impressions: 9100, likes: 445, comments: 156, engagementRate: 6.6, date: "2026-04-22" },
  { id: "tp13", platform: "instagram", caption: "Recette rapide 🥗 — bowl thaï en moins de 20 minutes", impressions: 7800, likes: 689, comments: 43, engagementRate: 9.4, date: "2026-05-04" },
  { id: "tp14", platform: "linkedin", caption: "Pourquoi j'ai arrêté de mesurer mon succès en nombre d'abonnés", impressions: 10500, likes: 601, comments: 212, engagementRate: 7.7, date: "2026-05-16" },
  { id: "tp15", platform: "instagram", caption: "Le kit créatif que j'emmène partout 🎒 — setup minimaliste", impressions: 8200, likes: 734, comments: 61, engagementRate: 9.7, date: "2026-05-24" },
]
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add lib/mock-data.ts
git commit -m "feat: add Analytics types and mock data (timeSeries + topPosts)"
```

---

## Task 3 : Hook `useAnalyticsData`

**Files:**
- Create: `hooks/useAnalyticsData.ts`

- [ ] **Step 1 : Créer `hooks/useAnalyticsData.ts`**

```ts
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

    // Série engagement par plateforme par date
    const engMap = new Map<string, ChartDataPoint>()
    for (const d of currentData) {
      const pt: ChartDataPoint = engMap.get(d.date) ?? { date: d.date }
      if (d.platform === "instagram") pt.instagram = d.engagementRate
      else pt.linkedin = d.engagementRate
      engMap.set(d.date, pt)
    }
    const engagementSeries = Array.from(engMap.values()).sort((a, b) =>
      a.date.localeCompare(b.date)
    )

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
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add hooks/useAnalyticsData.ts
git commit -m "feat: add useAnalyticsData hook with filtering and KPI computation"
```

---

## Task 4 : KpiCard + KpiGrid

**Files:**
- Create: `components/analytics/KpiCard.tsx`
- Create: `components/analytics/KpiGrid.tsx`

- [ ] **Step 1 : Créer `components/analytics/KpiCard.tsx`**

```tsx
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
    <div className="bg-[#1a1a1a] border border-zinc-800 rounded-lg p-4">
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
```

- [ ] **Step 2 : Créer `components/analytics/KpiGrid.tsx`**

```tsx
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
```

- [ ] **Step 3 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 4 : Commit**

```bash
git add components/analytics/KpiCard.tsx components/analytics/KpiGrid.tsx
git commit -m "feat: add KpiCard and KpiGrid components"
```

---

## Task 5 : DateRangePicker

**Files:**
- Create: `components/analytics/DateRangePicker.tsx`

- [ ] **Step 1 : Créer `components/analytics/DateRangePicker.tsx`**

```tsx
"use client"

import { cn } from "@/lib/utils"
import type { DateRange } from "@/hooks/useAnalyticsData"

type Preset = { label: string; days: number }

const PRESETS: Preset[] = [
  { label: "7j", days: 7 },
  { label: "30j", days: 30 },
  { label: "90j", days: 90 },
  { label: "12m", days: 365 },
]

type DateRangePickerProps = {
  value: DateRange
  onChange: (range: DateRange) => void
}

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
}

function today(): string {
  return new Date().toISOString().split("T")[0]
}

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const activePreset = PRESETS.find(
    (p) => value.from === daysAgo(p.days) && value.to === today()
  )

  function applyPreset(preset: Preset) {
    onChange({ from: daysAgo(preset.days), to: today() })
  }

  function handleFromChange(from: string) {
    if (from && from <= value.to) onChange({ ...value, from })
  }

  function handleToChange(to: string) {
    if (to && to >= value.from) onChange({ ...value, to })
  }

  const inputClass =
    "bg-zinc-900 border border-zinc-700 rounded-md px-2 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500 transition-colors"

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            onClick={() => applyPreset(preset)}
            className={cn(
              "px-3 py-1 rounded-md text-xs font-medium transition-colors",
              activePreset?.label === preset.label
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-white hover:bg-zinc-800"
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
        <input
          type="date"
          value={value.from}
          max={value.to}
          onChange={(e) => handleFromChange(e.target.value)}
          className={inputClass}
        />
        <span>→</span>
        <input
          type="date"
          value={value.to}
          min={value.from}
          max={today()}
          onChange={(e) => handleToChange(e.target.value)}
          className={inputClass}
        />
      </div>
    </div>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/analytics/DateRangePicker.tsx
git commit -m "feat: add DateRangePicker with presets and custom range"
```

---

## Task 6 : ImpressionsChart

**Files:**
- Create: `components/analytics/ImpressionsChart.tsx`

- [ ] **Step 1 : Créer `components/analytics/ImpressionsChart.tsx`**

```tsx
"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import type { TooltipProps } from "recharts"
import type { ChartDataPoint } from "@/hooks/useAnalyticsData"

type ImpressionsChartProps = {
  data: ChartDataPoint[]
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
}

function formatK(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(0)}k`
  return String(value)
}

function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1.5">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }} className="flex gap-2">
          <span>{entry.name}</span>
          <span className="font-semibold">{entry.value?.toLocaleString("fr-FR")}</span>
        </p>
      ))}
    </div>
  )
}

export function ImpressionsChart({ data }: ImpressionsChartProps) {
  const tickCount = Math.min(data.length, 7)
  const step = Math.max(1, Math.floor(data.length / tickCount))
  const ticks = data.filter((_, i) => i % step === 0).map((d) => d.date)

  return (
    <div className="bg-[#1a1a1a] border border-zinc-800 rounded-lg p-4">
      <p className="text-sm font-medium text-zinc-200 mb-4">Impressions & Portée</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="date"
            ticks={ticks}
            tickFormatter={formatDate}
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatK}
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: "11px", color: "#a1a1aa", paddingTop: "8px" }}
          />
          <Line
            type="monotone"
            dataKey="impressions"
            name="Impressions"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#6366f1" }}
          />
          <Line
            type="monotone"
            dataKey="reach"
            name="Portée"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#8b5cf6" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/analytics/ImpressionsChart.tsx
git commit -m "feat: add ImpressionsChart (Recharts LineChart)"
```

---

## Task 7 : EngagementChart

**Files:**
- Create: `components/analytics/EngagementChart.tsx`

- [ ] **Step 1 : Créer `components/analytics/EngagementChart.tsx`**

```tsx
"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import type { TooltipProps } from "recharts"
import type { ChartDataPoint } from "@/hooks/useAnalyticsData"

type EngagementChartProps = {
  data: ChartDataPoint[]
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
}

function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1.5">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }} className="flex gap-2">
          <span>{entry.name}</span>
          <span className="font-semibold">{entry.value?.toFixed(1)}%</span>
        </p>
      ))}
    </div>
  )
}

export function EngagementChart({ data }: EngagementChartProps) {
  const tickCount = Math.min(data.length, 7)
  const step = Math.max(1, Math.floor(data.length / tickCount))
  const ticks = data.filter((_, i) => i % step === 0).map((d) => d.date)

  return (
    <div className="bg-[#1a1a1a] border border-zinc-800 rounded-lg p-4">
      <p className="text-sm font-medium text-zinc-200 mb-4">Engagement par plateforme</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barSize={6}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="date"
            ticks={ticks}
            tickFormatter={formatDate}
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `${v}%`}
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: "11px", color: "#a1a1aa", paddingTop: "8px" }}
          />
          <Bar dataKey="instagram" name="Instagram" fill="#f472b6" radius={[2, 2, 0, 0]} />
          <Bar dataKey="linkedin" name="LinkedIn" fill="#60a5fa" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/analytics/EngagementChart.tsx
git commit -m "feat: add EngagementChart (Recharts BarChart)"
```

---

## Task 8 : SubscriberGrowthChart

**Files:**
- Create: `components/analytics/SubscriberGrowthChart.tsx`

- [ ] **Step 1 : Créer `components/analytics/SubscriberGrowthChart.tsx`**

```tsx
"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import type { TooltipProps } from "recharts"
import type { ChartDataPoint } from "@/hooks/useAnalyticsData"

type SubscriberGrowthChartProps = {
  data: ChartDataPoint[]
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
}

function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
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
  const tickCount = Math.min(data.length, 7)
  const step = Math.max(1, Math.floor(data.length / tickCount))
  const ticks = data.filter((_, i) => i % step === 0).map((d) => d.date)

  return (
    <div className="bg-[#1a1a1a] border border-zinc-800 rounded-lg p-4">
      <p className="text-sm font-medium text-zinc-200 mb-4">Croissance abonnés</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="date"
            ticks={ticks}
            tickFormatter={formatDate}
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="newFollowers"
            name="Abonnés cumulés"
            stroke="#34d399"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#34d399" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/analytics/SubscriberGrowthChart.tsx
git commit -m "feat: add SubscriberGrowthChart (cumulative line chart)"
```

---

## Task 9 : TopPostsTable

**Files:**
- Create: `components/analytics/TopPostsTable.tsx`

- [ ] **Step 1 : Créer `components/analytics/TopPostsTable.tsx`**

```tsx
import { Badge } from "@/components/ui/badge"
import type { AnalyticsTopPost } from "@/lib/mock-data"

type TopPostsTableProps = {
  posts: AnalyticsTopPost[]
}

const platformStyles: Record<string, string> = {
  instagram: "bg-pink-500/20 text-pink-400 border-pink-800",
  linkedin: "bg-blue-500/20 text-blue-400 border-blue-800",
}

function formatK(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}

export function TopPostsTable({ posts }: TopPostsTableProps) {
  return (
    <div className="bg-[#1a1a1a] border border-zinc-800 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-zinc-800">
        <p className="text-sm font-medium text-zinc-200">Top posts</p>
        <p className="text-xs text-zinc-500 mt-0.5">Classés par impressions sur la période</p>
      </div>

      {posts.length === 0 ? (
        <p className="text-xs text-zinc-600 text-center py-10">
          Aucun post sur cette période
        </p>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="text-left text-xs text-zinc-500 font-medium px-4 py-2.5 w-8">#</th>
              <th className="text-left text-xs text-zinc-500 font-medium px-4 py-2.5 w-28">Plateforme</th>
              <th className="text-left text-xs text-zinc-500 font-medium px-4 py-2.5">Contenu</th>
              <th className="text-right text-xs text-zinc-500 font-medium px-4 py-2.5">Imp.</th>
              <th className="text-right text-xs text-zinc-500 font-medium px-4 py-2.5">❤</th>
              <th className="text-right text-xs text-zinc-500 font-medium px-4 py-2.5">Eng%</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, i) => (
              <tr key={post.id} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/20 transition-colors">
                <td className="px-4 py-3 text-xs text-zinc-500 tabular-nums">{i + 1}</td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className={`text-xs ${platformStyles[post.platform]}`}>
                    {post.platform}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm text-zinc-300 max-w-xs">
                  <p className="line-clamp-2 leading-snug">{post.caption}</p>
                </td>
                <td className="px-4 py-3 text-sm text-zinc-300 text-right tabular-nums">
                  {formatK(post.impressions)}
                </td>
                <td className="px-4 py-3 text-sm text-zinc-400 text-right tabular-nums">
                  {formatK(post.likes)}
                </td>
                <td className="px-4 py-3 text-sm text-zinc-300 text-right tabular-nums font-medium">
                  {post.engagementRate}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add components/analytics/TopPostsTable.tsx
git commit -m "feat: add TopPostsTable component"
```

---

## Task 10 : Page Analytics (réécriture)

**Files:**
- Modify: `app/analytics/page.tsx`

- [ ] **Step 1 : Remplacer entièrement `app/analytics/page.tsx`**

```tsx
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
  const [dateRange, setDateRange] = useState<DateRange>(getDefaultRange)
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
```

- [ ] **Step 2 : Vérifier TypeScript**

```bash
npx tsc --noEmit
```

Expected : zéro erreur.

- [ ] **Step 3 : Commit**

```bash
git add app/analytics/page.tsx
git commit -m "feat: rewrite Analytics page with Recharts, date picker, and KPIs"
```

---

## Task 11 : Vérification finale

**Files:** aucun

- [ ] **Step 1 : Build de production**

```bash
npm run build
```

Expected : `✓ Compiled successfully`, route `/analytics` présente, zéro erreur TypeScript.

- [ ] **Step 2 : Commit si nécessaire**

```bash
git add .
git commit -m "chore: verify analytics dashboard build"
```
