"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

interface MapHeaderContentProps {
  onToggleSidebar: () => void
}

export default function MapHeaderContent({ onToggleSidebar }: MapHeaderContentProps) {
  return (
    <header className="bg-secondary/50 border-b border-accent px-3 sm:px-4 py-3 flex items-center justify-between gap-2 flex-shrink-0">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        {/* Close button */}
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-accent/20 rounded-lg transition text-foreground flex-shrink-0"
          aria-label="Close sidebar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Logo */}
        <div className="text-lg font-bold text-primary whitespace-nowrap">
          Poker<span className="text-foreground">Finder</span>
          <span className="text-primary ml-1">◆</span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex items-center gap-3 text-xs sm:text-sm">
        <Link href="/" className="text-foreground hover:text-accent transition whitespace-nowrap">
          Home
        </Link>
        <Link href="/legal" className="text-foreground hover:text-accent transition whitespace-nowrap">
          Legal
        </Link>
        <Link href="/report-bug" className="text-foreground hover:text-accent transition whitespace-nowrap">
          Report Bug
        </Link>
        <Button variant="ghost" size="sm" className="text-foreground hover:bg-accent/20 p-1">
          <span>→</span>
        </Button>
      </nav>
    </header>
  )
}
