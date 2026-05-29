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
