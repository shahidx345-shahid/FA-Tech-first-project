"use client"

import type React from "react"
import { Home, LayoutDashboard, User, Bug, Shield, LogOut } from 'lucide-react'
import Link from "next/link"
import { usePathname } from 'next/navigation'

export default function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname()

  const sidebarClasses = mobile 
    ? "w-full h-auto bg-secondary/95 p-4 flex flex-col overflow-y-auto" 
    : "fixed left-0 top-0 w-56 sm:w-64 h-screen bg-[#1a1d22] border-r border-border p-3 sm:p-4 md:p-6 flex flex-col z-40 overflow-y-auto"

  return (
    <aside className={sidebarClasses}>
      {!mobile && (
        <div className="mt-16 mb-6 sm:mb-8">
          <div className="rounded-2xl bg-white/10 border border-white/15 shadow-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 sm:w-12 h-10 sm:h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <LayoutDashboard className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-foreground font-semibold text-xs sm:text-sm truncate">Company Name</h3>
                <p className="text-muted-foreground text-xs truncate">Branch Name</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={mobile ? "flex-1 space-y-2" : "flex-1 space-y-2 sm:space-y-3"}>
        <Link href="/">
          <NavItem icon={<Home className="w-5 h-5" />} label="Home" active={pathname === "/"} />
        </Link>
        <Link href="/dashboard">
          <NavItem
            icon={<LayoutDashboard className="w-5 h-5" />}
            label="Dashboard"
            active={pathname === "/dashboard"}
          />
        </Link>
        <Link href="/profile">
          <NavItem icon={<User className="w-5 h-5" />} label="Profile" />
        </Link>
      </nav>

      {/* Bottom Navigation */}
      <div className={mobile ? "space-y-2 pt-4 border-t border-border" : "space-y-2 sm:space-y-3 pt-4 border-t border-border"}>
        <Link href="/report-bug">
          <NavItem icon={<Bug className="w-5 h-5" />} label="Report Bug" active={pathname === "/report-bug"} />
        </Link>
        <NavItem icon={<Shield className="w-5 h-5" />} label="Privacy Policy" />
        <NavItem icon={<LogOut className="w-5 h-5" />} label="Logout" className="text-red-500 hover:bg-red-500/10" />
      </div>
    </aside>
  )
}

function NavItem({
  icon,
  label,
  active = false,
  className = "",
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
  className?: string
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm ${
        active ? "bg-primary/20 text-primary" : "text-muted-foreground hover:bg-secondary/50"
      } ${className}`}
    >
      {icon}
      <span className="font-medium truncate">{label}</span>
    </button>
  )
}
