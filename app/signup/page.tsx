"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { Mail, Lock, User, Phone, Building2, GitBranch, Eye, EyeOff, Camera } from 'lucide-react'

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    branchName: "",
    phoneNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <div className="min-h-screen bg-[#111827] flex flex-col items-center justify-center px-4 py-8">
      {/* Avatar Upload Circle */}
      <div className="mb-8 mt-4">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#5f27b7] flex items-center justify-center cursor-pointer hover:bg-[#4c1fa0] transition">
          <Camera size={32} className="text-white" />
        </div>
      </div>

      <div className="w-full max-w-lg mb-6 space-y-3 px-4">
        <button className="w-full bg-white text-black hover:bg-gray-100 font-semibold py-3 rounded-lg flex items-center justify-center gap-2 text-base transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z" />
          </svg>
          Sign up with Google
        </button>
        <button className="w-full bg-black text-white hover:bg-gray-900 font-semibold py-3 rounded-lg flex items-center justify-center gap-2 text-base transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 13.75c-.59 0-1.05.46-1.05 1.08 0 .63.46 1.08 1.05 1.08.59 0 1.05-.45 1.05-1.08 0-.62-.46-1.08-1.05-1.08z" />
          </svg>
          Sign up with Apple
        </button>
      </div>

      {/* Divider */}
      <div className="w-full max-w-lg relative mb-6 px-4">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-[#334155]" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-[#111827] px-2 text-gray-500">or sign up with</span>
        </div>
      </div>

      {/* Sign Up Form */}
      <div className="w-full max-w-lg px-4">
        <div className="space-y-6">
          {/* First Name & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">
                First Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">
                Last Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
              </div>
            </div>
          </div>

          {/* Company Name & Branch Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">
                Company Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type="text"
                  name="companyName"
                  placeholder="Enter your company name"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">Branch Name</label>
              <div className="relative">
                <GitBranch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type="text"
                  name="branchName"
                  placeholder="Enter your branch name (optional)"
                  value={formData.branchName}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Optional: Leave blank if not applicable</p>
            </div>
          </div>

          {/* Phone Number & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="Enter your phone number"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">
                Email <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
              </div>
            </div>
          </div>

          {/* Password & Confirm Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-10 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-white font-semibold mb-2 text-sm">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5f27b7]" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-10 py-3 rounded-lg bg-[#1e293b] border border-[#334155] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5f27b7] text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <button className="w-full bg-[#5f27b7] hover:bg-[#4c1fa0] text-white font-semibold py-3 rounded-lg text-base transition-colors mt-8">
            Create Account
          </button>

          {/* Sign In Link */}
          <p className="text-center text-gray-500 text-base mt-8">
            Already have an account?{" "}
            <Link href="/login" className="text-[#5f27b7] hover:text-[#6327c0] font-semibold transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
