"use client"

const EVENTS = [
	{
		venue: "Eatons Hill Hotel",
		address: "646 S Pine Rd, Eatons Hill QLD 4037",
		name: "Monday Night Poker",
		schedule: "Monday 26th May",
		time: "7pm",
		pricing: ["$250", "$25,000"],
	},
	{
		venue: "Eatons Hill Hotel",
		address: "646 S Pine Rd, Eatons Hill QLD 4037",
		name: "Tuesday Tournament",
		schedule: "Tuesday 27th May",
		time: "7pm",
		pricing: ["$250"],
	},
	{
		venue: "Eatons Hill Hotel",
		address: "646 S Pine Rd, Eatons Hill QLD 4037",
		name: "Wednesday Cash Game",
		schedule: "Wednesday 28th May",
		time: "7pm",
		pricing: ["$250", "$25,000"],
	},
	{
		venue: "Eatons Hill Hotel",
		address: "646 S Pine Rd, Eatons Hill QLD 4037",
		name: "Thursday Night Poker",
		schedule: "Thursday 29th May",
		time: "7pm",
		pricing: ["$250"],
	},
	{
		venue: "Eatons Hill Hotel",
		address: "646 S Pine Rd, Eatons Hill QLD 4037",
		name: "Friday Tournament",
		schedule: "Friday 30th May",
		time: "7pm",
		pricing: ["$250", "$25,000"],
	},
	{
		venue: "Eatons Hill Hotel",
		address: "646 S Pine Rd, Eatons Hill QLD 4037",
		name: "Saturday Championship",
		schedule: "Saturday 31st May",
		time: "7pm",
		pricing: ["$250"],
	},
]

export default function EventCard() {
	return (
		<div className="space-y-3 text-xs sm:text-sm text-foreground">
			<p>6 Events Found</p>
			{EVENTS.map((event, index) => (
				<div
					key={`${event.name}-${index}`}
					className="rounded-lg bg-card/50 border border-border/40 p-3 sm:p-4 space-y-1"
				>
					{index === 0 ? (
						<div className="space-y-2">
							<div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.35em]" style={{ color: '#8b5cf6' }}>
								<span className="px-2 py-0.5 rounded-full border" style={{ borderColor: '#8b5cf6', color: '#8b5cf6' }}>
									KINGS
								</span>
								<span className="px-2 py-0.5 rounded-full border" style={{ borderColor: '#8b5cf6', color: '#8b5cf6' }}>
									POKER
								</span>
							</div>
							<p className="text-sm font-semibold text-foreground">
								Kings Poker
							</p>
							<p className="text-xs text-muted-foreground">
								Newcastle
							</p>
							<button className="px-2 py-0.5 rounded border text-[10px] uppercase tracking-wide" style={{ borderColor: '#8b5cf6', color: '#8b5cf6' }}>
								Report Bug
							</button>
							<div className="h-px" style={{ backgroundColor: '#8b5cf6' }} />
							<p>{event.venue}</p>
							<p>{event.address}</p>
							<p>{event.name}</p>
							<p>{event.schedule}</p>
							<p>Hold&apos;em</p>
							<p>Freezeout</p>
							<p>Dealer Dealt</p>
							<p>$10,000</p>
							<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-[11px] sm:text-xs">
								<div>
									<p className="font-semibold text-foreground">Reg Open</p>
									<p className="text-muted-foreground">6:00pm</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Start Time</p>
									<p className="text-muted-foreground">7:00pm</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Reg Closed</p>
									<p className="text-muted-foreground">8:00pm | Level 8</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Total Buy In</p>
									<p className="text-muted-foreground">$250</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Entry Fee</p>
									<p className="text-muted-foreground">TBA</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Admin Fee</p>
									<p className="text-muted-foreground">TBA</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Chips</p>
									<p className="text-muted-foreground">40,000</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Re-Entries</p>
									<p className="text-muted-foreground">∞</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Add On</p>
									<p className="text-muted-foreground">$100</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Chips</p>
									<p className="text-muted-foreground">40,000</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Bonus Label</p>
									<p className="text-muted-foreground">$100</p>
								</div>
								<div>
									<p className="font-semibold text-foreground">Chips</p>
									<p className="text-muted-foreground">40,000</p>
								</div>
							</div>
							<div className="space-y-1 pt-2 text-[11px] sm:text-xs">
								<p className="font-semibold text-foreground">About:</p>
								<p className="text-muted-foreground">
									Join us for an unforgettable night of poker, skill, and
									excitement.
								</p>
							</div>
						</div>
					) : (
						<div className="space-y-1">
							<p>{event.venue}</p>
							<p>{event.address}</p>
							<p>{event.name}</p>
							<p>{event.schedule}</p>
							<p>{event.time}</p>
							<p>{event.pricing.join(" ")}</p>
						</div>
					)}
				</div>
			))}
		</div>
	)
}
