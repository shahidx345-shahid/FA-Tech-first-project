"use client"

import { useState } from "react"

export default function AuthMenu({ showAuthButton = true }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex items-center gap-2">
      <button onClick={() => setIsOpen(!isOpen)} className="relative text-xl hover:opacity-80 transition">
        👤
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-[9997]" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-32 bg-secondary border border-accent/30 rounded-lg shadow-lg z-[9998] top-8">
            <button
              onClick={() => {
                setIsOpen(false)
                window.location.href = "/dashboard"
              }}
              className="block w-full text-left px-3 py-2 text-xs md:text-sm text-foreground rounded-t-lg transition"
              style={{ 
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5a26aa'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              Dashboard
            </button>
            <button
              onClick={() => {
                setIsOpen(false)
                window.location.href = "/logout"
              }}
              className="block w-full text-left px-3 py-2 text-xs md:text-sm text-red-400 rounded-b-lg transition"
              style={{ 
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5a26aa'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              Sign Out
            </button>
          </div>
        </>
      )}

      {showAuthButton && (
        <a
  href="/login"
  className="text-foreground hover:text-[#5c27af] text-sm md:text-base"
>
  ⟶
</a>

      )}
    </div>
  )
}
