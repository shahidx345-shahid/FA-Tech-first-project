"use client"

import { Clock } from 'lucide-react'
import Image from "next/image"
import type { FullEvent } from "@/components/event-details"

interface Venue {
  id: number
  name: string
  address: string
  events: FullEvent[]
}

interface EventSidebarProps {
  venues: Venue[]
  onSelectEvent?: (venue: Venue, event: FullEvent) => void
}

export default function EventSidebar({ venues, onSelectEvent }: EventSidebarProps) {
  return (
    <div className="overflow-auto h-full bg-[#282b30]">
      <div className="p-2 sm:p-4 space-y-3">
        {venues.map((venue) => (
          <div key={venue.id} className="space-y-2">
            {venue.events.length === 0 ? (
              <div className="rounded-lg bg-card/50 border border-border/40 p-3 sm:p-4 text-xs text-muted-foreground">
                No events scheduled
              </div>
            ) : (
              venue.events.map((event) => (
                <button
                  key={event.id}
                  onClick={() => onSelectEvent?.(venue, event)}
                  className="w-full text-left rounded-lg bg-card/60 border border-accent/20 hover:border-accent/40 p-3 sm:p-4 hover:bg-card/80 transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  {/* Venue Info */}
                  <div className="flex items-start gap-2 mb-2">
                    <Image
                      src="/location-logo.png"
                      alt="Location"
                      width={16}
                      height={16}
                      className="flex-shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-foreground">{venue.name}</div>
                      <div className="text-xs text-muted-foreground">{venue.address}</div>
                    </div>
                  </div>

                  {/* Event Name */}
                  <div className="text-sm font-semibold text-foreground mb-1">{event.name}</div>

                  {/* Time and Buy-in */}
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-red-500" />
                      {event.time}
                    </div>
                    <div className="text-white font-semibold">{event.buyin}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
