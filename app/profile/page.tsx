"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { User, Phone, Building2, GitBranch } from "lucide-react"
import PageHeader from "@/components/page-header"

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    firstName: "Shahid",
    lastName: "Hussain",
    phoneNumber: "",
    companyName: "",
    branchName: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCompleteProfile = () => {
    console.log("Profile completed:", formData)
  }

  const handleSkip = () => {
    console.log("Skipped profile completion")
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <PageHeader />

      <main className="flex-1 pt-24 px-4 sm:px-6 md:px-8 pb-8 sm:pb-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">Complete Your Profile</h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Help us personalize your experience by completing your business profile
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5 sm:space-y-6">
            {/* First Name */}
            <div>
              <label className="block text-foreground font-semibold mb-2 text-sm sm:text-base">
                First Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500" />
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter your first name"
                  className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-foreground font-semibold mb-2 text-sm sm:text-base">
                Last Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500" />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter your last name"
                  className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-foreground font-semibold mb-2 text-sm sm:text-base">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500" />
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-foreground font-semibold mb-2 text-sm sm:text-base">
                Company Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500" />
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Enter your company name"
                  className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Branch Name */}
            <div>
              <label className="block text-foreground font-semibold mb-2 text-sm sm:text-base">Branch Name</label>
              <div className="relative">
                <GitBranch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500" />
                <input
                  type="text"
                  name="branchName"
                  value={formData.branchName}
                  onChange={handleInputChange}
                  placeholder="Enter your branch name (optional)"
                  className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2">Optional: Leave blank if not applicable</p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                onClick={handleCompleteProfile}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg text-sm sm:text-base"
              >
                Complete Profile
              </Button>
              <Button
                onClick={handleSkip}
                variant="outline"
                className="flex-1 sm:flex-none sm:px-8 bg-card border border-border text-foreground hover:bg-secondary py-3 rounded-lg text-sm sm:text-base"
              >
                Skip
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
