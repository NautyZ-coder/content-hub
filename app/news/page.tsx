import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Badge } from "@/components/ui/badge"
import { newsArticles } from "@/lib/mock-data"

const tagColors: Record<string, string> = {
  Instagram: "text-pink-400 border-pink-800",
  Tendances: "text-violet-400 border-violet-800",
  Algorithme: "text-blue-400 border-blue-800",
  Marketing: "text-amber-400 border-amber-800",
  Monétisation: "text-emerald-400 border-emerald-800",
}

export default function NewsPage() {
  return (
    <DashboardLayout title="News Consolidator">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">Actualités</h2>
          <p className="text-sm text-zinc-400">Les dernières nouvelles sur Instagram et le marketing de contenu.</p>
        </div>

        <div className="space-y-3">
          {newsArticles.map((article) => (
            <div key={article.id} className="bg-surface-card border border-zinc-800 rounded-lg p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white mb-1">{article.title}</p>
                  <p className="text-xs text-zinc-400 mb-2">{article.summary}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-400">{article.source}</span>
                    <span className="text-zinc-700">·</span>
                    <span className="text-xs text-zinc-400">{article.date}</span>
                  </div>
                </div>
                <Badge variant="outline" className={tagColors[article.tag] ?? "text-zinc-400 border-zinc-700"}>
                  {article.tag}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
