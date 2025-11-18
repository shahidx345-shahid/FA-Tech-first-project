"use client"

import { useState, useEffect } from "react"
import EventSidebar from "@/components/event-sidebar"
import EventDetails, { type FullEvent } from "@/components/event-details"
import MapView from "@/components/map-view"
import FilterCard from "@/components/filter-card"
import PageHeader from "@/components/page-header"

type Venue = {
  id: number
  name: string
  address: string
  lat: number
  lng: number
  events: FullEvent[]
}

const VENUES: Venue[] = [
  {
    id: 1,
    name: "Central Leagues Club",
    address: "8 Bula Street, Charlestown, New South Wales, Australia",
    lat: -33.3183,
    lng: 151.6349,
    events: [
      {
        id: "central-leagues-club-thursday",
        name: "Thursday Night $2000 GTD",
        date: "12/11/25",
        time: "11:30 AM",
        buyin: "$25.00",
        chips: "2,000.00",
        guaranteed: "$2,000",
      },
    ],
  },
  {
    id: 2,
    name: "The Belmore Hotel Maitland",
    address: "476 High Street, Maitland, New South Wales, Australia",
    lat: -32.7385,
    lng: 151.5625,
    events: [
      {
        id: "belmore-hotel-thursday",
        name: "Thursday Night $750 GTD",
        date: "12/11/25",
        time: "11:45 AM",
        buyin: "$25.00",
        chips: "750.00",
        guaranteed: "$750",
      },
    ],
  },
  {
    id: 3,
    name: "Blackbutt Hotel",
    address: "80 Orchardtown Road, New Lambton, New South Wales, Australia",
    lat: -32.854,
    lng: 151.6784,
    events: [
      {
        id: "blackbutt-hotel-crazy",
        name: "Crazy Pineapple Rotation",
        date: "12/11/25",
        time: "9:30 AM",
        buyin: "$70.00",
        chips: "$0.00",
      },
      {
        id: "blackbutt-hotel-mga",
        name: "MGA November Mix @ PlayLive",
        date: "12/11/25",
        time: "11:00 AM",
        buyin: "$400.00",
        chips: "$0.00",
      },
      {
        id: "blackbutt-hotel-friday",
        name: "Friday Night Poker m",
        date: "12/11/25",
        time: "11:00 AM",
        buyin: "$120.00",
        chips: "$1,000.00",
      },
    ],
  },
  {
    id: 4,
    name: "Great Northern Hotel Newcastle",
    address: "83-89 Scott Street, Newcastle, New South Wales, Australia",
    lat: -32.9263,
    lng: 151.7735,
    events: [
      {
        id: "great-northern-thursday",
        name: "Thursday Night $500 GTD",
        date: "12/11/25",
        time: "1:00 PM",
        buyin: "$25.00",
        chips: "500.00",
        guaranteed: "$500",
      },
    ],
  },
  {
    id: 5,
    name: "PlayLive",
    address: "129 York Street, South Melbourne, Victoria, Australia",
    lat: -37.8136,
    lng: 144.9631,
    events: [
      {
        id: "playlive-mga",
        name: "MGA November Mix @ PlayLive",
        date: "12/11/25",
        time: "11:00 AM",
        buyin: "$400.00",
        chips: "$0.00",
      },
    ],
  },
  {
    id: 6,
    name: "The Grand Hotel",
    address: "2 Main Street, Huonville, Tasmania, Australia",
    lat: -43.0372,
    lng: 147.4239,
    events: [
      {
        id: "grand-hotel-kingdom",
        name: "Kingdom PKO $5000 GTD",
        date: "12/11/25",
        time: "6:30 AM",
        buyin: "$150.00",
        chips: "$5,000.00",
      },
    ],
  },
]

const UPCOMING_EVENTS = VENUES.flatMap((venue) =>
  venue.events.map((event) => ({
    venueId: venue.id,
    venueName: venue.name,
    venueAddress: venue.address,
    event,
  })),
)

export default function HomePage() {
  const [isMobile, setIsMobile] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [appliedFilters, setAppliedFilters] = useState(null)
  const [mounted, setMounted] = useState(false)
  const [selected, setSelected] = useState<null | { venueName: string; venueAddress: string; event: FullEvent }>(null)

  // When true, the page content should be visually blinded and non-interactive
  const overlayOpen = showFilter

  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock body scroll while an overlay is open
  useEffect(() => {
    if (!overlayOpen) return
    const original = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = original
    }
  }, [overlayOpen])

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

  const getFilterChips = () => {
    if (!appliedFilters) {
      return []
    }

    const chips = []

    if (appliedFilters.dateRange === "today") {
      chips.push({ label: "Today", icon: "📅" })
    } else if (appliedFilters.dateRange === "tomorrow") {
      chips.push({ label: "Tomorrow", icon: "📅" })
    } else if (appliedFilters.dateRange === "custom" && appliedFilters.startDate && appliedFilters.endDate) {
      chips.push({
        label: `${appliedFilters.startDate.toLocaleDateString()} - ${appliedFilters.endDate.toLocaleDateString()}`,
        icon: "📅",
      })
    }

    chips.push({ label: `$${appliedFilters.minBuyIn}-$${appliedFilters.maxBuyIn}`, icon: "💰" })
    chips.push({ label: `${appliedFilters.searchRadius}km Radius`, icon: "📍" })

    return chips
  }

  const filterChips = getFilterChips()

  if (!mounted) return null

  return (
    <div className="flex flex-col h-screen bg-background home-scrollbar">
      <PageHeader />

      <div className="pt-16 space-y-3">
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
              <svg
                className="w-4 h-4 md:w-5 md:h-5 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2.586a1 1 0 0 1-.293.707l-6.414 6.414a1 1 0 0 0-.293.707V17l-4 4v-6.586a1 1 0 0 0-.293-.707L3.293 7.293A1 1 0 0 1 3 6.586V4z" />
              </svg>
            </button>

            {filterChips.length === 0 ? (
              <span className="text-xs md:text-sm text-muted-foreground">No Filters applied</span>
            ) : (
              filterChips.map((chip, idx) => (
                <div
                  key={idx}
                  className="bg-green-500/20 border border-green-500/50 text-foreground px-2 md:px-3 py-1 rounded-full text-xs whitespace-nowrap flex items-center gap-1"
                >
                  <span className="text-xs">{chip.icon}</span>
                  <span className="hidden sm:inline">{chip.label}</span>
                </div>
              ))
            )}

            <div className="ml-auto text-xs md:text-sm text-[#5b26ad] whitespace-nowrap flex-shrink-0">
              ⊙ {UPCOMING_EVENTS.length} Events Found
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && isMobile && (
          <>
            <div className="fixed inset-0 bg-black/50 z-[9998] md:hidden" onClick={() => setSidebarOpen(false)} />
            <div
              className={`fixed inset-y-0 left-0 w-64 bg-secondary/40 border-r border-accent/30 overflow-hidden flex flex-col z-[9999] md:hidden shadow-2xl ${showFilter ? "pointer-events-none" : ""}`}
            >
              <div className="p-2 border-b border-accent/30 flex items-center justify-between bg-secondary/60">
                <span className="text-sm font-semibold text-foreground">Events</span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1 hover:bg-accent/20 rounded text-foreground"
                >
                  ✕
                </button>
              </div>
              <EventSidebar
                venues={VENUES}
                onSelectEvent={(venue, event) => {
                  setSelected({ venueName: venue.name, venueAddress: venue.address, event })
                  setSidebarOpen(false)
                }}
              />
            </div>
          </>
        )}

        {/* Desktop sidebar */}
        {sidebarOpen && !isMobile && (
          <div
            className={`w-64 md:w-80 bg-secondary/40 border-r border-accent/30 overflow-hidden flex flex-col ${showFilter ? "pointer-events-none" : ""}`}
          >
            <EventSidebar
              venues={VENUES}
              onSelectEvent={(venue, event) =>
                setSelected({ venueName: venue.name, venueAddress: venue.address, event })
              }
            />
          </div>
        )}

        <div
          className={`flex-1 overflow-hidden relative ${showFilter ? "pointer-events-none" : ""} ${isMobile && sidebarOpen ? "z-0" : ""}`}
        >
          <MapView venues={VENUES} />
        </div>

        {selected && (
          <EventDetails
            open={true}
            onOpenChange={(o) => !o && setSelected(null)}
            venueName={selected.venueName}
            venueAddress={selected.venueAddress}
            event={selected.event}
          />
        )}

        {showFilter && (
          <FilterCard
            open={showFilter}
            onOpenChange={setShowFilter}
            onApplyFilters={(filters) => {
              setAppliedFilters(filters)
            }}
          />
        )}
      </div>
    </div>
  )
}
