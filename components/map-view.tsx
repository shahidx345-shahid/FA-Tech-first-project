"use client"

import dynamic from "next/dynamic"

const MapComponent = dynamic(() => import("@/components/leaflet-map"), { ssr: false })

interface MapViewProps {
  venues: Array<{
    id: number
    name: string
    address: string
    lat: number
    lng: number
  }>
}

export default function MapView({ venues }: MapViewProps) {
  return <MapComponent venues={venues} />
}
