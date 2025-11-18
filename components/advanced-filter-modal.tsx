"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface AdvancedFilterModalProps {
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
  gameVariant?: string
  buyInFormat?: string
  dealerType?: string
}

export default function AdvancedFilterModal({ open, onOpenChange, onApplyFilters }: AdvancedFilterModalProps) {
  const [filters, setFilters] = useState<FilterValues>({
    dateRange: "today",
    minBuyIn: 100,
    maxBuyIn: 1000,
    searchRadius: 100,
  })

  const [startDate, setStartDate] = useState<Date | undefined>(undefined)
  const [endDate, setEndDate] = useState<Date | undefined>(undefined)

  const handleApply = () => {
    onApplyFilters({
      ...filters,
      startDate: filters.dateRange === "custom" ? startDate : undefined,
      endDate: filters.dateRange === "custom" ? endDate : undefined,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-accent/30 text-foreground">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Search Filters</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Date Range Section */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Quick Select</h3>
            <div className="flex gap-2">
              {[
                { label: "Today", value: "today" as const },
                { label: "Tomorrow", value: "tomorrow" as const },
                { label: "Custom", value: "custom" as const },
              ].map((option) => (
                <Button
                  key={option.value}
                  onClick={() => setFilters({ ...filters, dateRange: option.value })}
                  variant={filters.dateRange === option.value ? "default" : "outline"}
                  className={
                    filters.dateRange === option.value
                      ? "bg-primary text-primary-foreground"
                      : "border-accent/30 hover:bg-accent/10"
                  }
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Date Range */}
          {filters.dateRange === "custom" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full border-accent/30 justify-start text-left bg-transparent"
                    >
                      {startDate?.toLocaleDateString() || "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-card border-accent/30">
                    <Calendar mode="single" selected={startDate} onSelect={setStartDate} className="text-foreground" />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Finish Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full border-accent/30 justify-start text-left bg-transparent"
                    >
                      {endDate?.toLocaleDateString() || "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-card border-accent/30">
                    <Calendar mode="single" selected={endDate} onSelect={setEndDate} className="text-foreground" />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          )}

          {/* Buy In Limits */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Buy In Limits</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground">Min Buy In</Label>
                <Input
                  type="number"
                  value={filters.minBuyIn}
                  onChange={(e) => setFilters({ ...filters, minBuyIn: Number(e.target.value) })}
                  className="bg-input border-accent/30 text-foreground mt-1"
                  placeholder="100"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Max Buy In</Label>
                <Input
                  type="number"
                  value={filters.maxBuyIn}
                  onChange={(e) => setFilters({ ...filters, maxBuyIn: Number(e.target.value) })}
                  className="bg-input border-accent/30 text-foreground mt-1"
                  placeholder="1000"
                />
              </div>
            </div>
          </div>

          {/* Search Radius */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-sm">Search Radius</h3>
              <span className="text-sm text-accent">{filters.searchRadius} km</span>
            </div>
            <Slider
              value={[filters.searchRadius]}
              onValueChange={(value) => setFilters({ ...filters, searchRadius: value[0] })}
              min={1}
              max={500}
              step={5}
              className="w-full"
            />
            <Button variant="outline" className="w-full border-accent/30 text-foreground text-sm bg-transparent">
              Change Search Location
            </Button>
          </div>

          {/* Other Filters */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Other</h3>
            <div className="space-y-2">
              <Select>
                <SelectTrigger className="bg-input border-accent/30 text-foreground">
                  <SelectValue placeholder="Game Variant" />
                </SelectTrigger>
                <SelectContent className="bg-card border-accent/30">
                  <SelectItem value="hold-em">Hold Em</SelectItem>
                  <SelectItem value="omaha">Omaha</SelectItem>
                  <SelectItem value="stud">Stud</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="bg-input border-accent/30 text-foreground">
                  <SelectValue placeholder="Buy In Format" />
                </SelectTrigger>
                <SelectContent className="bg-card border-accent/30">
                  <SelectItem value="cash">Cash Game</SelectItem>
                  <SelectItem value="tournament">Tournament</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="bg-input border-accent/30 text-foreground">
                  <SelectValue placeholder="Dealer Type" />
                </SelectTrigger>
                <SelectContent className="bg-card border-accent/30">
                  <SelectItem value="player">Player Dealt</SelectItem>
                  <SelectItem value="professional">Professional Dealer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleApply} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
