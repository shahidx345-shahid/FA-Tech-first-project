"use client"

import { useEffect, useRef, useState } from "react"
import ReactDOM from 'react-dom'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { X } from 'lucide-react'

interface FilterCardProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onApplyFilters: (filters: FilterValues) => void
}

export interface FilterValues {
  dateRange: "today" | "tomorrow" | "custom"
  startDate?: Date
  endDate?: Date
  minBuyIn: number
  maxBuyIn: number
  searchRadius: number
  searchContent?: string
  gameVariant?: string
  buyInFormat?: string
  dealerType?: string
}

export default function FilterCard({ open, onOpenChange, onApplyFilters }: FilterCardProps) {
  const [filters, setFilters] = useState<FilterValues>({
    dateRange: "today",
    minBuyIn: 100,
    maxBuyIn: 1000,
    searchRadius: 100,
    searchContent: "",
  })

  const [startDate, setStartDate] = useState<Date | undefined>(undefined)
  const [endDate, setEndDate] = useState<Date | undefined>(undefined)

  const handleApply = () => {
    onApplyFilters({
      ...filters,
      startDate,
      endDate,
    })
    onOpenChange(false)
  }

  if (!open) return null

  const mountRef = useRef<HTMLDivElement | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const el = document.createElement('div')
    el.setAttribute('data-slot', 'filtercard-portal')
    el.style.position = 'fixed'
    el.style.top = '0'
    el.style.left = '0'
    el.style.width = '100%'
    el.style.height = '100%'
    el.style.zIndex = '2147483646'
    el.style.pointerEvents = 'none'
    mountRef.current = el
    document.body.appendChild(el)
    setMounted(true)
    return () => {
      if (mountRef.current) document.body.removeChild(mountRef.current)
    }
  }, [])

  if (!mounted || !mountRef.current) return null

  return ReactDOM.createPortal(
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 2147483646,
          backdropFilter: 'blur(4px)',
          pointerEvents: 'auto',
        }}
        onClick={() => onOpenChange(false)}
      />

      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2147483647,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: typeof window !== 'undefined' && window.innerWidth < 640 ? 12 : 16,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            background: '#1a1f2e',
            border: '1px solid #6127bc',
            borderRadius: 12,
            padding: typeof window !== 'undefined' && window.innerWidth < 640 ? 16 : 24,
            boxShadow: '0 10px 30px rgba(97, 39, 188, 0.2)',
            width: '100%',
            maxWidth: typeof window !== 'undefined' && window.innerWidth < 640 ? 'calc(100% - 24px)' : 448,
            maxHeight: '90vh',
            overflowY: 'auto',
          }}
          className="rounded-lg w-full max-w-md h-fit max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-foreground">Search Filters</h2>
            <button
              onClick={() => onOpenChange(false)}
              className="text-muted-foreground hover:text-foreground transition p-1"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Quick date select */}
          <div className="mb-4 sm:mb-6">
            <div className="flex gap-1.5 sm:gap-2 mb-3">
              {[
                { label: "Today", value: "today" as const },
                { label: "Tomorrow", value: "tomorrow" as const },
                { label: "Custom", value: "custom" as const },
              ].map((option) => (
                <Button
                  key={option.value}
                  onClick={() => setFilters({ ...filters, dateRange: option.value })}
                  variant={filters.dateRange === option.value ? "default" : "outline"}
                  className={`flex-1 text-xs sm:text-sm py-1.5 sm:py-2 ${
                    filters.dateRange === option.value
                      ? "bg-[#6127bc] text-white hover:bg-[#5221a8]"
                      : "border-[#6127bc]/50 bg-transparent text-foreground hover:bg-[#6127bc]/10"
                  }`}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Date Range */}
          {filters.dateRange === "custom" && (
            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div>
                <Label className="text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2 block">Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full border-[#6127bc]/50 justify-start text-left bg-[#0f1419] text-xs sm:text-sm text-foreground hover:bg-[#6127bc]/10"
                    >
                      {startDate?.toLocaleDateString() || "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-card border-[#6127bc]/50">
                    <Calendar mode="single" selected={startDate} onSelect={setStartDate} />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label className="text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2 block">Finish Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full border-[#6127bc]/50 justify-start text-left bg-[#0f1419] text-xs sm:text-sm text-foreground hover:bg-[#6127bc]/10"
                    >
                      {endDate?.toLocaleDateString() || "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-card border-[#6127bc]/50">
                    <Calendar mode="single" selected={endDate} onSelect={setEndDate} />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          )}

          {/* Buy In Limits */}
          <div className="mb-4 sm:mb-6">
            <h3 className="font-semibold text-xs sm:text-sm mb-2 sm:mb-3 text-foreground">Buy in Limits</h3>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div>
                <Label className="text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2 block">Min Buy In</Label>
                <Input
                  type="number"
                  value={filters.minBuyIn}
                  onChange={(e) => setFilters({ ...filters, minBuyIn: Number(e.target.value) })}
                  className="bg-[#0f1419] border-[#6127bc]/50 text-foreground placeholder-muted-foreground text-xs sm:text-sm"
                  placeholder="100"
                />
              </div>
              <div>
                <Label className="text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2 block">Max Buy In</Label>
                <Input
                  type="number"
                  value={filters.maxBuyIn}
                  onChange={(e) => setFilters({ ...filters, maxBuyIn: Number(e.target.value) })}
                  className="bg-[#0f1419] border-[#6127bc]/50 text-foreground placeholder-muted-foreground text-xs sm:text-sm"
                  placeholder="1000"
                />
              </div>
            </div>
          </div>

          {/* Search Radius */}
          <div className="mb-4 sm:mb-6">
            <div className="flex justify-between items-center mb-2 sm:mb-3">
              <h3 className="font-semibold text-xs sm:text-sm text-foreground">Search Radius</h3>
              <span className="text-xs sm:text-sm text-[#6127bc] font-semibold">{filters.searchRadius} km</span>
            </div>
            <Slider
              value={[filters.searchRadius]}
              onValueChange={(value) => setFilters({ ...filters, searchRadius: value[0] })}
              min={1}
              max={500}
              step={5}
              className="w-full mb-2 sm:mb-3"
            />
            <div className="space-y-2 sm:space-y-3">
              <Input
                type="text"
                value={filters.searchContent || ""}
                onChange={(e) => setFilters({ ...filters, searchContent: e.target.value })}
                className="bg-[#0f1419] border-[#6127bc]/50 text-foreground w-full text-xs sm:text-sm"
                placeholder="Change search location"
              />
              
              <div>
                <h3 className="font-semibold text-xs sm:text-sm text-foreground mb-2 sm:mb-3">Other</h3>
                <div className="space-y-2 sm:space-y-3">
                  <Select value={filters.gameVariant || ""} onValueChange={(value) => setFilters({ ...filters, gameVariant: value })}>
                    <SelectTrigger className="bg-[#0f1419] border-[#6127bc]/50 text-foreground text-xs sm:text-sm w-full">
                      <SelectValue placeholder="Game Variant" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-[#6127bc]/50">
                      <SelectItem value="hold-em" className="hover:bg-[#8b5cf6] focus:bg-[#8b5cf6]">Hold Em</SelectItem>
                      <SelectItem value="omaha" className="hover:bg-[#8b5cf6] focus:bg-[#8b5cf6]">Omaha</SelectItem>
                      <SelectItem value="stud" className="hover:bg-[#8b5cf6] focus:bg-[#8b5cf6]">Stud</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filters.buyInFormat || ""} onValueChange={(value) => setFilters({ ...filters, buyInFormat: value })}>
                    <SelectTrigger className="bg-[#0f1419] border-[#6127bc]/50 text-foreground text-xs sm:text-sm w-full">
                      <SelectValue placeholder="Buy In Format" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-[#6127bc]/50">
                      <SelectItem value="cash" className="hover:bg-[#8b5cf6] focus:bg-[#8b5cf6]">Cash Game</SelectItem>
                      <SelectItem value="tournament" className="hover:bg-[#8b5cf6] focus:bg-[#8b5cf6]">Tournament</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filters.dealerType || ""} onValueChange={(value) => setFilters({ ...filters, dealerType: value })}>
                    <SelectTrigger className="bg-[#0f1419] border-[#6127bc]/50 text-foreground text-xs sm:text-sm w-full">
                      <SelectValue placeholder="Dealer Type" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-[#6127bc]/50">
                      <SelectItem value="player" className="hover:bg-[#8b5cf6] focus:bg-[#8b5cf6]">Player Dealt</SelectItem>
                      <SelectItem value="professional" className="hover:bg-[#8b5cf6] focus:bg-[#8b5cf6]">Professional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Apply button */}
          <Button
            onClick={handleApply}
            className="w-full bg-[#6127bc] text-white hover:bg-[#5221a8] text-xs sm:text-sm font-semibold py-1.5 sm:py-2"
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </>,
    mountRef.current
  )
}
