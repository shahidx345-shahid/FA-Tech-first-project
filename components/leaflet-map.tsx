"use client"

import { useEffect, useRef, useState } from "react"

interface Venue {
  id: number
  name: string
  address: string
  lat: number
  lng: number
}

interface LeafletMapProps {
  venues: Venue[]
}

export default function LeafletMap({ venues }: LeafletMapProps) {
  const mapRef = useRef<any>(null)
  const mapInstanceRef = useRef<any>(null)
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    if (!window.L) {
      // Load CSS
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
      document.head.appendChild(link)

      // Load JS
      const script = document.createElement("script")
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
      script.onload = () => {
        setMapReady(true)
      }
      document.body.appendChild(script)
    } else {
      setMapReady(true)
    }
  }, [])

  useEffect(() => {
    if (!mapReady || !mapRef.current || mapInstanceRef.current) return

    const L = window.L

    mapInstanceRef.current = L.map(mapRef.current).setView([-27.3814, 152.8951], 11)

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(mapInstanceRef.current)

    // Add markers for venues
    venues.forEach((venue) => {
      const marker = L.marker([venue.lat, venue.lng])
        .bindPopup(`<strong>${venue.name}</strong><br/>${venue.address}`)
        .addTo(mapInstanceRef.current)

      marker.on("click", () => {
        marker.openPopup()
      })
    })
  }, [mapReady, venues])

  return <div ref={mapRef} className="w-full h-full bg-slate-200" />
}
