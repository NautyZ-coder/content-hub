"use client"

import {
  Camera,
  BarChart2,
  CalendarDays,
  Users,
  Newspaper,
  ChevronLeft,
  ChevronRight,
  Share2,
} from "lucide-react"
import { SidebarItem } from "./SidebarItem"
import { useSidebar } from "@/context/SidebarContext"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/instagram", label: "Instagram Manager", icon: Camera },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/calendar", label: "Content Calendar", icon: CalendarDays },
  { href: "/competitors", label: "Competitor Tracker", icon: Users },
  { href: "/news", label: "News Consolidator", icon: Newspaper },
  { href: "/linkedin", label: "LinkedIn", icon: Share2 },
]

export function Sidebar() {
  const { isCollapsed, toggle } = useSidebar()

  return (
    <aside
      className={cn(
        "flex flex-col bg-surface-sidebar border-r border-zinc-800 transition-all duration-300 shrink-0",
        isCollapsed ? "w-16" : "w-60"
      )}
    >
      <div
        className={cn(
          "flex items-center h-16 px-4 border-b border-zinc-800",
          isCollapsed ? "justify-center" : ""
        )}
      >
        {!isCollapsed && (
          <span className="font-semibold text-white text-sm">Content Hub</span>
        )}
      </div>

      <nav className="flex-1 p-2 space-y-1">
        {navItems.map((item) => (
          <SidebarItem key={item.href} {...item} />
        ))}
      </nav>

      <div className="p-2 border-t border-zinc-800">
        <button
          onClick={toggle}
          className="w-full flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          aria-label={isCollapsed ? "Ouvrir la sidebar" : "Réduire la sidebar"}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  )
}
