# Content Hub

Personal social media content management dashboard built with Next.js.

## Features

| Page | Description |
|---|---|
| **Instagram** | Account stats, recent posts, scheduled posts |
| **LinkedIn** | Kanban board — Backlog / Drafts / Scheduled / Published |
| **Analytics** | Recharts line & bar charts, date range picker, KPIs with period-over-period deltas |
| **Calendar** | Monthly editorial calendar, platform filter, day detail panel |
| **Competitors** | Competitor tracking table |
| **News** | Content industry news feed |

## Stack

- [Next.js 16](https://nextjs.org/) — App Router
- [React 19](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) — UI components
- [Recharts](https://recharts.org/) — data visualizations
- [Lucide React](https://lucide.dev/) — icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/                    # Next.js App Router pages
components/
  analytics/            # Analytics page components
  calendar/             # Calendar page components
  instagram/            # Instagram page components
  layout/               # Shell: Sidebar, Header, DashboardLayout
  linkedin/             # LinkedIn kanban components
  ui/                   # shadcn/ui primitives
context/                # React contexts (SidebarContext)
hooks/                  # Data hooks (useAnalyticsData, useCalendarData)
lib/
  mock/                 # Mock data split by domain
  mock-data.ts          # Barrel re-export
  utils.ts              # cn() helper
```

## Data

All data is currently mocked (`lib/mock/`). Each domain has its own file:

- `instagram.ts` — account stats and posts
- `linkedin.ts` — kanban posts
- `analytics.ts` — time series and top posts (365 days, deterministic)
- `calendar.ts` — editorial calendar posts (3 months)
- `competitors.ts` — competitor accounts and news articles

To connect real data, replace the relevant hook (`hooks/useAnalyticsData.ts`, `hooks/useCalendarData.ts`) with API calls — components don't need to change.
