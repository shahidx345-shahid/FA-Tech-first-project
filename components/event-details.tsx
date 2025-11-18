"use client"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { MapPin, Clock, DollarSign, Building, Coins, RefreshCw, Snowflake, User, CreditCard, Wallet } from 'lucide-react'

export interface FullEvent {
  id: string
  name: string
  date: string
  time: string
  buyin: string
  chips: string
  organizer?: string
  venueCity?: string
  gameVariant?: string
  format?: string
  dealerType?: string
  guaranteed?: string
  regOpen?: string
  startTime?: string
  regClosed?: string
  totalBuyIn?: string
  entryFee?: string
  adminFee?: string
  reEntries?: string
  addOn?: string
  addOnChips?: string
  bonusLabel?: string
  bonusChips?: string
  about?: string
}

export default function EventDetails({
  open,
  onOpenChange,
  venueName,
  venueAddress,
  event,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  venueName: string
  venueAddress: string
  event: FullEvent
}) {
  const v = event

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] md:w-full bg-card/95 border border-accent/20 text-foreground p-0 mx-auto max-h-[95vh] overflow-y-auto rounded-xl">
        <div className="flex flex-col h-full">
          <div className="px-4 sm:px-6 py-3 border-b border-accent/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-red-600 text-white px-3 py-1 rounded text-xs font-bold">HOST</div>
              <span className="text-sm font-semibold text-foreground">{v.organizer || "Host TBA"}</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-xs text-accent hover:underline">Report Bug</button>
              <button
                onClick={() => onOpenChange(false)}
                className="text-muted-foreground hover:text-foreground transition text-lg"
              >
                ×
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="px-4 sm:px-6 py-4 space-y-4 flex-1 overflow-y-auto">
            <div>
              <div className="flex items-start gap-2 mb-3">
                <MapPin className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-sm text-foreground">{venueName}</div>
                  <div className="text-xs text-muted-foreground">{venueAddress}</div>
                </div>
              </div>
              <div className="h-px" style={{ backgroundColor: '#ef4444' }} />
            </div>

            <div>
              <div className="text-sm font-bold text-foreground mb-1">{v.name}</div>
              <div className="text-xs text-muted-foreground mb-3">{v.date}</div>
              <div className="h-px" style={{ backgroundColor: '#ef4444' }} />
            </div>

            <div className="py-3 space-y-3">
              <div className="grid grid-cols-4 gap-3">
                <div className="flex flex-col items-center justify-center text-center">
                  <Snowflake className="w-5 h-5 mb-1" style={{ color: '#8b5cf6' }} />
                  <span className="text-xs font-medium text-foreground">{v.format || "Freezeout"}</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <CreditCard className="w-5 h-5 mb-1" style={{ color: '#8b5cf6' }} />
                  <span className="text-xs font-medium text-foreground">{v.gameVariant || "No-Limit Holdem"}</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <User className="w-5 h-5 mb-1" style={{ color: '#8b5cf6' }} />
                  <span className="text-xs font-medium text-foreground">{v.dealerType || "nodealer"}</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <DollarSign className="w-5 h-5 mb-1" style={{ color: '#8b5cf6' }} />
                  <span className="text-xs font-semibold text-foreground">{v.guaranteed || v.buyin}</span>
                </div>
              </div>
            </div>

            <div className="h-px" style={{ backgroundColor: '#ef4444' }} />

            <div className="py-3 grid grid-cols-3 gap-2 text-center">
              <div>
                <Clock className="w-4 h-4 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Reg Open</div>
                <div className="text-[11px] text-foreground font-semibold">{v.regOpen || "11:00 AM"}</div>
              </div>
              <div>
                <Clock className="w-4 h-4 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Start Time</div>
                <div className="text-[11px] text-foreground font-semibold">{v.startTime || v.time}</div>
              </div>
              <div>
                <Clock className="w-4 h-4 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Reg Closed</div>
                <div className="text-[11px] text-foreground font-semibold">{v.regClosed || "1:15 PM"}</div>
              </div>
            </div>

            <div className="h-px" style={{ backgroundColor: '#ef4444' }} />

            <div className="py-3 grid grid-cols-3 gap-2 text-center">
              <div>
                <DollarSign className="w-4 h-4 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Total Buy In</div>
                <div className="text-[11px] text-foreground font-semibold">{v.totalBuyIn || v.buyin}</div>
              </div>
              <div>
                <DollarSign className="w-4 h-4 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Buy In</div>
                <div className="text-[11px] text-foreground font-semibold">{v.entryFee || "$22.00"}</div>
              </div>
              <div>
                <Building className="w-4 h-4 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Admin Fee</div>
                <div className="text-[11px] text-foreground font-semibold">{v.adminFee || "$3.00"}</div>
              </div>
            </div>

            <div className="h-px" style={{ backgroundColor: '#ef4444' }} />

            <div className="py-3 grid grid-cols-2 gap-2 text-center">
              <div>
                <Coins className="w-5 h-5 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Chips</div>
                <div className="text-[11px] text-foreground font-semibold">{v.chips || "50,000"}</div>
              </div>
              <div>
                <RefreshCw className="w-5 h-5 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                <div className="text-xs font-medium text-foreground">Re-Entries</div>
                <div className="text-[11px] text-foreground font-semibold">{v.reEntries || "∞"}</div>
              </div>
            </div>

            <div className="h-px" style={{ backgroundColor: '#ef4444' }} />

            {v.addOn && (
              <div className="py-3 grid grid-cols-2 gap-2 text-center">
                <div>
                  <DollarSign className="w-5 h-5 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                  <div className="text-xs font-medium text-foreground">Add On</div>
                  <div className="text-[11px] text-foreground font-semibold">{v.addOn}</div>
                </div>
                <div>
                  <Coins className="w-5 h-5 mx-auto mb-1" style={{ color: '#8b5cf6' }} />
                  <div className="text-xs font-medium text-foreground">Chips</div>
                  <div className="text-[11px] text-foreground font-semibold">{v.addOnChips || "50,000"}</div>
                </div>
              </div>
            )}

            {v.about && (
              <>
                <div className="py-3">
                  <div className="text-xs font-medium text-foreground mb-2">About</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{v.about}</div>
                </div>
              </>
            )}
            {!v.about && (
              <>
                <div className="py-3">
                  <div className="text-xs font-medium text-foreground mb-2">About</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">Join us for an unforgettable night of poker, skills, and excitement.</div>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
