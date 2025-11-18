"use client"

import { useEffect, useState } from "react"
import { MenuIcon, AlertTriangle, X } from 'lucide-react'
import Link from "next/link"
import AuthMenu from "@/components/auth-menu"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import Image from "next/image"

export default function PageHeader() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <>
      <div className="fixed top-0 left-0 right-0 border-b border-accent/30 px-2 sm:px-4 py-2 sm:py-3 flex items-center justify-between w-full z-[10000] h-16 min-h-16 gap-2 sm:gap-4" style={{ backgroundColor: '#111827' }}>
        {/* Left: Hamburger Menu (Mobile only) */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger className="sm:hidden p-1.5 rounded-lg border border-accent/30 text-foreground bg-transparent focus:outline-none focus:ring-2 focus:ring-accent flex-shrink-0">
            <MenuIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </SheetTrigger>
          <SheetContent side="left" className="bg-[#111827] border-accent/30 w-full max-w-xs sm:max-w-sm overflow-y-auto flex flex-col p-0">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-accent/20">
              <button onClick={() => setIsOpen(false)} className="text-foreground hover:text-accent transition-colors flex-shrink-0">
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <Image
                src="/pokerfinder-logo.png"
                alt="PokerFinder"
                width={120}
                height={40}
                className="h-7 sm:h-8 w-auto"
                priority
              />
              <div className="w-5 sm:w-6 flex-shrink-0" />
            </div>

            {/* Menu Items as Cards */}
            <nav className="flex flex-col gap-2 sm:gap-3 p-4 sm:p-6">
              <Link
                href="/"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 bg-primary text-white font-semibold rounded-lg text-center text-sm sm:text-base hover:bg-primary/90 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <button className="w-full py-2.5 sm:py-3 px-3 sm:px-4 bg-card border border-accent/20 text-foreground font-semibold rounded-lg text-center text-sm sm:text-base hover:bg-card/80 transition-colors">
                Create Event
              </button>
              <Link
                href="/legal"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 bg-card border border-accent/20 text-foreground font-semibold rounded-lg text-center text-sm sm:text-base hover:bg-card/80 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Legal
              </Link>
              <Link
                href="/report-bug"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 bg-card border border-accent/20 text-foreground font-semibold rounded-lg text-center text-sm sm:text-base hover:bg-card/80 transition-colors flex items-center justify-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <AlertTriangle className="w-4 h-4" />
                Report Bug
              </Link>
              <Link
                href="/login"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 bg-card border border-accent/20 text-foreground font-semibold rounded-lg text-center text-sm sm:text-base hover:bg-card/80 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo Center (Mobile only) */}
        <div className="sm:hidden flex-1 flex justify-center px-1 min-w-0">
          <Image
            src="/pokerfinder-logo.png"
            alt="PokerFinder"
            width={140}
            height={48}
            className="h-8 w-auto"
            priority
          />
        </div>

        {/* Logo Left (Desktop only) */}
        <div className="hidden sm:flex items-center px-2">
          <Image
            src="/pokerfinder-logo.png"
            alt="PokerFinder"
            width={160}
            height={56}
            className="h-10 w-auto"
            priority
          />
        </div>

        {/* Right side: Desktop links, Auth Menu */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-shrink-0 sm:flex-1 sm:justify-end">
          <Link
            href="/"
            className="hidden md:inline text-xs lg:text-sm text-foreground hover:text-[#5b26ad] whitespace-nowrap transition-colors"
          >
            Home
          </Link>
          <Link
            href="/legal"
            className="text-xs lg:text-sm text-foreground hover:text-[#5b26ad] hidden md:inline whitespace-nowrap transition-colors"
          >
            Legal
          </Link>
          <Link
            href="/report-bug"
            className="text-xs lg:text-sm text-foreground hover:text-[#5b26ad] hidden md:inline whitespace-nowrap transition-colors"
          >
            Report Bug
          </Link>
          <div className="hidden sm:flex items-center gap-1 sm:gap-2">
            <AuthMenu showAuthButton={true} />
          </div>

          <Link
            href="/report-bug"
            aria-label="Report bug"
            className="p-1.5 sm:hidden rounded-lg border border-transparent bg-transparent text-muted-foreground flex items-center justify-center shadow-none focus:outline-none focus:ring-2 focus:ring-accent/30 flex-shrink-0 hover:text-[#5b26ad] transition-colors"
          >
            <AlertTriangle className="w-4 h-4" />
          </Link>
        </div>
      </div>
      <div className="fixed top-16 left-0 right-0 h-1 bg-[#6127bc] z-[9999]" />
    </>
  )
}
