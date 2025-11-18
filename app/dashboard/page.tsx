"use client"
import { useState } from "react"
import Image from "next/image"
import Sidebar from "@/components/sidebar"
import { Menu, ChevronUp, Edit2, Trash2, Plus, X } from 'lucide-react'
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"

interface Event {
  id: string
  name: string
  date: string
  time: string
  buyIn: string
  chips: string
  gtd: string
  blinds: string
  levels: string
  duration: string
}

interface VenueEvent {
  venue: string
  address: string
  dates: {
    date: string
    events: Event[]
  }[]
}

const DASHBOARD_VENUES: VenueEvent[] = [
  {
    venue: "Venue Name",
    address: "Venue Address",
    dates: [
      {
        date: "Tuesday 15th July 2025",
        events: [
          {
            id: "1",
            name: "Event 1",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
          {
            id: "2",
            name: "Event 1",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
        ],
      },
      {
        date: "Wednesday 16th July 2025",
        events: [
          {
            id: "3",
            name: "Event 1",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
          {
            id: "4",
            name: "Event 2",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
        ],
      },
    ],
  },
  {
    venue: "Venue Name",
    address: "Venue Address",
    dates: [
      {
        date: "Tuesday 15th July 2025",
        events: [
          {
            id: "5",
            name: "Event 1",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
        ],
      },
      {
        date: "Wednesday 16th July 2025",
        events: [
          {
            id: "6",
            name: "Event 1",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
          {
            id: "7",
            name: "Event 2",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
        ],
      },
    ],
  },
  {
    venue: "Venue Name",
    address: "Venue Address",
    dates: [
      {
        date: "Tuesday 15th July 2025",
        events: [
          {
            id: "8",
            name: "Event 1",
            date: "26/05/25",
            time: "2:00pm",
            buyIn: "$250",
            chips: "40,000",
            gtd: "$25,000 GTD",
            blinds: "$200 + $50",
            levels: "3:30pm / 10",
            duration: "25mins",
          },
        ],
      },
    ],
  },
]

export default function DashboardPage() {
  const [expandedVenues, setExpandedVenues] = useState<Set<number>>(new Set([0, 1, 2]))
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false) // add mobile menu state

  const toggleVenue = (idx: number) => {
    const newExpanded = new Set(expandedVenues)
    if (newExpanded.has(idx)) {
      newExpanded.delete(idx)
    } else {
      newExpanded.add(idx)
    }
    setExpandedVenues(newExpanded)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Full-width Header - Responsive */}
      <div className="fixed top-0 w-full px-3 sm:px-4 md:px-8 py-3 z-30" style={{ backgroundColor: '#111827' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger className="md:hidden p-2 rounded-lg border border-accent/30 text-foreground hover:bg-background/50 transition-colors">
              <Menu className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent side="left" className="bg-secondary/95 border-accent/30 w-64 p-0">
              <div className="flex flex-col h-full">
                <div className="p-4 border-b border-accent/20">
                  <Image
                    src="/pokerfinder-logo.png"
                    alt="PokerFinder"
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                    priority
                  />
                </div>
                <Sidebar mobile />
              </div>
            </SheetContent>
          </Sheet>

          <div className="flex items-center flex-1 md:flex-none">
            <Image
              src="/pokerfinder-logo.png"
              alt="PokerFinder Logo"
              width={160}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </div>
        </div>
      </div>

      <div className="fixed top-16 left-0 w-full h-1 bg-[#6127bc] z-30" />

      {/* Main Row: Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden pt-20">
        {/* Sidebar - Hidden on mobile, fixed on desktop */}
        <div className="hidden md:block fixed left-0 top-20 h-[calc(100vh-80px)] overflow-y-auto">
          <Sidebar />
        </div>

        {/* Dashboard Content - Full width on mobile, with left margin on desktop */}
        <div className="flex-1 w-full md:ml-56 lg:ml-64">
          <div className="px-3 sm:px-4 md:px-8 py-4 sm:py-6">
            {/* Title and Create Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">Dashboard</h2>
              <button className="bg-primary hover:bg-primary/90 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg flex items-center gap-2 transition-colors text-sm sm:text-base w-full sm:w-auto justify-center">
                <Plus className="w-4 h-4" />
                <span>Create Event</span>
              </button>
            </div>

            {/* Event Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 pb-8">
              {DASHBOARD_VENUES.map((venueGroup, idx) => (
                <div key={`${venueGroup.venue}-${idx}`} className="space-y-0">
                  {/* Venue Card - Collapsible Header */}
                  <button
                    onClick={() => toggleVenue(idx)}
                    className="w-full rounded-lg p-4 hover:opacity-90 transition-colors flex items-center justify-between gap-3 group"
                    style={{ backgroundColor: '#282b30' }}
                  >
                    <div className="flex items-center gap-3 min-w-0 text-left">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                        <Image
                          src="/venue-heart-icon.png"
                          alt="Venue Icon"
                          width={32}
                          height={32}
                          className="w-6 h-6"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-foreground font-semibold text-sm truncate">{venueGroup.venue}</h3>
                        <p className="text-muted-foreground text-xs truncate">{venueGroup.address}</p>
                      </div>
                    </div>
                    <ChevronUp
                      className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-200 ${
                        expandedVenues.has(idx) ? "rotate-0" : "rotate-180"
                      }`}
                    />
                  </button>

                  {/* Events - Conditionally Rendered Based on Expanded State */}
                  {expandedVenues.has(idx) && (
                    <div className="space-y-3 ml-4 mt-3 border-l border-accent/30 pl-4">
                      {venueGroup.dates.map((dateGroup, dateIdx) => (
                        <div key={`${dateGroup.date}-${dateIdx}`} className="space-y-3">
                          <p className="text-sm font-medium text-foreground">{dateGroup.date}</p>

                          {dateGroup.events.map((event) => (
                            <div
                              key={event.id}
                              className="bg-secondary/30 border border-border rounded-lg p-3 space-y-3 overflow-hidden"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h4 className="text-foreground font-semibold text-sm">{event.name}</h4>
                                  <p className="text-muted-foreground text-xs">{event.gtd}</p>
                                </div>
                                <div className="flex gap-1 flex-shrink-0">
                                  <button className="p-1 hover:bg-primary/20 rounded text-primary transition-colors">
                                    <Edit2 className="w-4 h-4" />
                                  </button>
                                  <button className="p-1 hover:bg-red-500/20 rounded text-red-500 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-xs">
                                <div>
                                  <p className="text-muted-foreground text-xs mb-1">Buy-in</p>
                                  <p className="text-accent font-semibold">{event.buyIn}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground text-xs mb-1">Time</p>
                                  <p className="text-foreground font-semibold">{event.time}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground text-xs mb-1">Chips</p>
                                  <p className="text-foreground font-semibold">{event.chips}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground text-xs mb-1">Blinds</p>
                                  <p className="text-accent font-semibold">{event.blinds}</p>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                                <div>
                                  <p className="text-muted-foreground text-xs mb-1">Levels</p>
                                  <p className="text-foreground font-semibold">{event.levels}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground text-xs mb-1">Duration</p>
                                  <p className="text-foreground font-semibold">{event.duration}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
