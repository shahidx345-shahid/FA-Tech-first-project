"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-[#111827] flex flex-col items-center justify-center px-4 py-8">
      <div className="mb-8">
        <Image
          src="/pokerfinder-logo.png"
          alt="PokerFinder Logo"
          width={280}
          height={70}
          priority
        />
      </div>

      {/* Logo and Title */}
      <div className="text-center mb-8 w-full max-w-md">
        <p className="text-gray-500 text-base sm:text-lg">Sign in to manage your events</p>
      </div>

      {/* Email Field */}
      <div className="w-full max-w-md mb-6">
        <label className="block text-white font-semibold mb-2 text-sm">Email</label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5f27b7]" />
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-base"
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="w-full max-w-md mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-white font-semibold text-sm">Password</label>
          <Link href="#" className="text-[#5f27b7] text-sm hover:text-[#4c1fa0] font-semibold">
            Forgot Password?
          </Link>
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5f27b7]" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-12 pr-12 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-base"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <button className="w-full max-w-md bg-[#5f27b7] hover:bg-[#4c1fa0] text-white font-semibold py-3 rounded-lg mb-6 mt-2 text-base transition-colors">
        Sign In
      </button>

      {/* Divider */}
      <div className="w-full max-w-md relative mb-6">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-[#334155]" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-[#111827] px-2 text-gray-500">or continue with</span>
        </div>
      </div>

      {/* Social Buttons */}
      <div className="w-full max-w-md space-y-3 mb-6">
        <button className="w-full bg-white text-black hover:bg-gray-100 font-semibold py-3 rounded-lg flex items-center justify-center gap-2 text-base transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 20c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z" />
          </svg>
          Continue with Google
        </button>
        <button className="w-full bg-black text-white hover:bg-gray-900 font-semibold py-3 rounded-lg flex items-center justify-center gap-2 text-base transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 13.75c-.59 0-1.05.46-1.05 1.08 0 .63.46 1.08 1.05 1.08.59 0 1.05-.45 1.05-1.08 0-.62-.46-1.08-1.05-1.08z" />
          </svg>
          Continue with Apple
        </button>
      </div>

      {/* Sign Up Link */}
      <p className="text-center text-gray-500 text-base w-full max-w-md">
        Don't have an account?{" "}
        <Link href="/signup" className="text-[#5f27b7] hover:text-[#6327c0] font-semibold transition-colors">
          Sign up
        </Link>
      </p>
    </div>
  )
}
