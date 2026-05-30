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
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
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
              <tr
                key={post.id}
                className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/20 transition-colors"
              >
                <td className="px-4 py-3 text-xs text-zinc-500 tabular-nums">{i + 1}</td>
                <td className="px-4 py-3">
                  <Badge
                    variant="outline"
                    className={`text-xs ${platformStyles[post.platform] ?? "text-zinc-400 border-zinc-700"}`}
                  >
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
                <td className="px-4 py-3 text-sm font-medium text-zinc-300 text-right tabular-nums">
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
