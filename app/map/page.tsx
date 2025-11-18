"use client"

import { useState, useEffect } from "react"
import EventSidebar from "@/components/event-sidebar"
import MapView from "@/components/map-view"
import FilterCard from "@/components/filter-card"
import PageHeader from "@/components/page-header"

const VENUES = [
  {
    id: 1,
    name: "Eatons Hill Hotel",
    address: "646 S Pine Rd, Eatons Hill QLD 4037",
    lat: -27.3814,
    lng: 152.8951,
    events: [
      { id: "e1", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" },
      { id: "e2", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" },
    ],
  },
  {
    id: 2,
    name: "Eatons Hill Hotel",
    address: "646 S Pine Rd, Eatons Hill QLD 4037",
    lat: -27.385,
    lng: 152.89,
    events: [{ id: "e3", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" }],
  },
  {
    id: 3,
    name: "Eatons Hill Hotel",
    address: "646 S Pine Rd, Eatons Hill QLD 4037",
    lat: -27.375,
    lng: 152.91,
    events: [
      { id: "e4", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" },
      { id: "e5", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" },
    ],
  },
  {
    id: 4,
    name: "Eatons Hill Hotel",
    address: "646 S Pine Rd, Eatons Hill QLD 4037",
    lat: -27.3798,
    lng: 152.9,
    events: [{ id: "e6", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" }],
  },
  {
    id: 5,
    name: "Eatons Hill Hotel",
    address: "646 S Pine Rd, Eatons Hill QLD 4037",
    lat: -27.388,
    lng: 152.88,
    events: [{ id: "e7", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" }],
  },
  {
    id: 6,
    name: "Eatons Hill Hotel",
    address: "646 S Pine Rd, Eatons Hill QLD 4037",
    lat: -27.372,
    lng: 152.905,
    events: [{ id: "e8", name: "Monday Night Poker", date: "26/05/25", time: "7pm", buyin: "$250", chips: "$25,000" }],
  },
]

export default function MapPage() {
  const [isMobile, setIsMobile] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showFilter, setShowFilter] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      setSidebarOpen(!mobile)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const filterChips = [
    { label: "26/08/23 - 22/2/25", icon: "📅" },
    { label: "$100-$1,000", icon: "💰" },
    { label: "My Location - 50km", icon: "📍" },
    { label: "Age to Enter - Ranking", icon: "🎯" },
    { label: "Friendzoned - No Entry", icon: "⛔" },
    { label: "Dealer Dealt", icon: "🃏" },
  ]

  return (
    <div className="flex flex-col h-screen bg-background pt-16">
      <PageHeader />

      <div className="bg-secondary/50 border-b border-accent/30 px-2 md:px-4 py-2 overflow-x-auto">
        <div className="flex items-center gap-1 md:gap-2 min-w-max">
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-accent/20 rounded transition text-foreground flex-shrink-0 text-sm md:text-base"
            >
              ☰
            </button>
          )}
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="p-1 md:p-2 hover:bg-accent/20 rounded transition text-foreground flex-shrink-0 flex items-center justify-center"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2.586a1 1 0 0 1-.293.707l-6.414 6.414a1 1 0 0 0-.293.707V17l-4 4v-6.586a1 1 0 0 0-.293-.707L3.293 7.293A1 1 0 0 1 3 6.586V4z" />
            </svg>
          </button>

          {filterChips.map((chip, idx) => (
            <div
              key={idx}
              className="bg-green-500/20 border border-green-500/50 text-foreground px-2 md:px-3 py-1 rounded-full text-xs whitespace-nowrap flex items-center gap-1"
            >
              <span className="text-xs">{chip.icon}</span>
              <span className="hidden sm:inline">{chip.label}</span>
            </div>
          ))}

          <div className="ml-auto text-xs md:text-sm text-accent whitespace-nowrap flex-shrink-0">⊙ 6 Events Found</div>
        </div>
      </div>

      <div
        className={`flex flex-1 overflow-hidden transition-all ${showFilter ? "blur-md" : ""}`}
        style={showFilter ? { filter: "blur(8px)" } : {}}
      >
        {sidebarOpen && (
          <div className="w-64 md:w-80 bg-secondary/40 border-r border-accent/30 overflow-hidden flex flex-col">
            <EventSidebar venues={VENUES} />
          </div>
        )}

        <div className="flex-1 overflow-hidden">
          <MapView venues={VENUES} />
        </div>
      </div>

      <FilterCard
        open={showFilter}
        onOpenChange={setShowFilter}
        onApplyFilters={(filters) => {
          console.log("[v0] Filters applied:", filters)
        }}
      />
    </div>
  )
}
