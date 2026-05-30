import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { StatCard } from "@/components/instagram/StatCard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { instagramStats, recentPosts, scheduledPosts } from "@/lib/mock-data"

export default function InstagramPage() {
  return (
    <DashboardLayout title="Instagram Manager">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">Vue d&apos;ensemble</h2>
          <p className="text-sm text-zinc-400">
            Planification, stats et contenu de ton compte Instagram.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Followers" value={instagramStats.followers} trend="up" trendLabel="+2.3% ce mois" />
          <StatCard label="Engagement" value={instagramStats.engagementRate} trend="up" trendLabel="+0.4%" />
          <StatCard label="Posts ce mois" value={instagramStats.postsThisMonth} />
          <StatCard label="Reach" value={instagramStats.reach} trend="up" trendLabel="+18%" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-surface-card border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white text-base">Posts récents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-3 p-3 rounded-md bg-zinc-900">
                  <div className="w-10 h-10 rounded bg-indigo-900/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-zinc-200 truncate">{post.caption}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{post.date}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-zinc-400">❤ {post.likes}</p>
                    <p className="text-xs text-zinc-400">💬 {post.comments}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-surface-card border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white text-base">Posts planifiés</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {scheduledPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-3 p-3 rounded-md bg-zinc-900">
                  <div className="w-10 h-10 rounded bg-violet-900/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-zinc-200 truncate">{post.caption}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{post.scheduledFor}</p>
                  </div>
                  <Badge variant="outline" className="text-violet-400 border-violet-800 shrink-0">
                    Planifié
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
