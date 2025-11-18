"use client"

import Image from "next/image"

export default function Header() {
  return (
    <header className="bg-secondary/50 border-b border-accent/50 px-3 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/pokerfinder-logo-header.png"
            alt="PokerFinder"
            width={140}
            height={40}
            className="h-8 w-auto"
            priority
          />
        </div>
      </div>
    </header>
  )
}
