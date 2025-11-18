"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Mail, Upload, X, File } from 'lucide-react'
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/page-header"

export default function ReportBugPage() {
  const [email, setEmail] = useState("")
  const [bugDescription, setBugDescription] = useState("")
  const [expectedBehavior, setExpectedBehavior] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [files, setFiles] = useState<File[]>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: Submit bug report to backend
      console.log({
        email,
        bugDescription,
        expectedBehavior,
        files,
      })

      // Reset form after successful submission
      setEmail("")
      setBugDescription("")
      setExpectedBehavior("")
      setFiles([])
      alert("Bug report submitted successfully!")
    } catch (error) {
      console.error("Error submitting bug report:", error)
      alert("Failed to submit bug report. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background w-full flex flex-col">
      <PageHeader />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-3 max-w-5xl mx-auto pt-24 w-full">
        {/* Back Button and Title */}
        <div className="flex items-center gap-3 mb-4">
          <Link href="/" className="text-accent hover:text-accent/80 transition p-1.5">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">Report Bug</h1>
        </div>

        {/* Form Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-foreground mb-1">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5b26ad] pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-secondary/50 border border-border rounded-lg pl-8 pr-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
              </div>

              {/* Bug Description Field */}
              <div>
                <label htmlFor="description" className="block text-xs font-medium text-foreground mb-1">
                  <span>Bug Description </span>
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  value={bugDescription}
                  onChange={(e) => setBugDescription(e.target.value)}
                  placeholder="Describe the issue you encountered..."
                  required
                  rows={4}
                  className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                />
              </div>

              {/* Expected Behavior Field */}
              <div>
                <label htmlFor="expected" className="block text-xs font-medium text-foreground mb-1">
                  How you would expect it to work?
                </label>
                <textarea
                  id="expected"
                  value={expectedBehavior}
                  onChange={(e) => setExpectedBehavior(e.target.value)}
                  placeholder="Describe the expected behavior..."
                  rows={4}
                  className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                />
              </div>
            </form>
          </div>

          {/* Attachments Section */}
          <div className="lg:col-span-1">
            <div className="bg-secondary/30 border border-border rounded-lg p-4">
              <h3 className="text-sm font-medium text-foreground mb-3">Attachments</h3>

              {/* File Upload Area */}
              <div className="mb-3">
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-accent/30 rounded-lg cursor-pointer hover:border-accent/50 transition-colors bg-secondary/20"
                >
                  <div className="flex flex-col items-center justify-center pt-3 pb-3">
                    <Upload className="w-6 h-6 text-[#5b26ad] mb-1" />
                    <p className="text-xs text-foreground mb-0.5">
                      <span className="font-semibold">Click to upload</span>
                    </p>
                    <p className="text-[10px] text-muted-foreground">PNG, JPG, GIF, PDF</p>
                  </div>
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    multiple
                    onChange={handleFileChange}
                    accept="image/*,.pdf,.doc,.docx"
                  />
                </label>
              </div>

              {/* File List */}
              {files.length > 0 && (
                <div className="space-y-1.5 mb-3 max-h-32 overflow-y-auto">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-1.5 bg-background border border-border rounded text-xs"
                    >
                      <div className="flex items-center gap-1.5 min-w-0 flex-1">
                        <File className="w-3 h-3 text-accent flex-shrink-0" />
                        <span className="text-xs text-foreground truncate">{file.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(index)}
                        className="text-red-500 hover:text-red-600 p-0.5 flex-shrink-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {files.length === 0 && (
                <p className="text-[10px] text-muted-foreground text-center">
                  You can still submit a text-only bug report.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end w-full mt-6 px-0 sm:px-0">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full sm:w-full lg:w-96 px-6 py-3 bg-[#6327c0] hover:bg-[#5520b0] disabled:bg-[#6327c0]/60 text-white font-semibold rounded-lg transition-colors"
          >
            {isSubmitting ? "Submitting..." : "Send Bug Report"}
          </button>
        </div>
      </main>
    </div>
  )
}
