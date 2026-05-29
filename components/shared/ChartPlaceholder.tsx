type ChartPlaceholderProps = {
  title: string
  data: number[]
}

export function ChartPlaceholder({ title, data }: ChartPlaceholderProps) {
  const max = Math.max(...data)

  return (
    <div className="bg-[#1a1a1a] border border-zinc-800 rounded-lg p-4">
      <p className="text-sm font-medium text-zinc-300 mb-4">{title}</p>
      <div className="flex items-end gap-1 h-24">
        {data.map((val, i) => (
          <div
            key={i}
            className="flex-1 bg-indigo-500/70 rounded-sm"
            style={{ height: `${(val / max) * 100}%` }}
          />
        ))}
      </div>
    </div>
  )
}
