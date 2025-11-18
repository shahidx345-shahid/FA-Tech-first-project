"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
interface MapHeaderProps {
  sidebarOpen: boolean
  onToggleSidebar: () => void
}
export default function MapHeader({ sidebarOpen, onToggleSidebar }: MapHeaderProps) {
  return (
    <header className="bg-secondary/50 border-b border-accent px-3 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          {/* Menu Toggle Button */}
          <button
            onClick={onToggleSidebar}
            className="p-2 hover:bg-accent/20 rounded-lg transition text-foreground flex-shrink-0 md:hidden"
            aria-label="Toggle sidebar"
          >
            <svg className="w-5 sm:w-6 h-5 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <div className="text-lg sm:text-2xl font-bold text-primary whitespace-nowrap">
            Poker<span className="text-foreground hidden sm:inline">Finder</span>
            <span className="text-primary ml-1">◆</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="hidden sm:flex items-center gap-3 sm:gap-6 text-sm sm:text-base">
          <Link href="/" className="text-foreground hover:text-accent transition whitespace-nowrap">
            Home
          </Link>
          <Link href="/legal" className="text-foreground hover:text-accent transition whitespace-nowrap">
            Legal
          </Link>
          <Link href="/report-bug" className="text-foreground hover:text-accent transition whitespace-nowrap">
            Report Bug
          </Link>
          <Button variant="ghost" className="text-foreground hover:bg-accent/20">
            <span>→</span>
          </Button>
        </nav>
      </div>
    </header>
  )
}
