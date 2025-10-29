"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { ArrowLeft, Menu, X, Trash2 } from "lucide-react"

export default function EditLinkPage() {
  const router = useRouter()
  const params = useParams()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "My Portfolio",
    url: "https://example.com",
    description: "My personal portfolio website",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // TODO: Implement link update logic
    setTimeout(() => {
      setIsLoading(false)
      router.push("/dashboard/links")
    }, 1000)
  }

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this link?")) {
      setIsLoading(true)
      // TODO: Implement link deletion logic
      setTimeout(() => {
        setIsLoading(false)
        router.push("/dashboard/links")
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="flex">
        <DashboardSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1">
          {/* Mobile Header */}
          <div className="lg:hidden border-b border-border bg-card/50 backdrop-blur p-4 flex items-center justify-between">
            <h1 className="font-bold text-lg">Edit Link</h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div className="p-4 sm:p-8">
            {/* Header */}
            <div className="mb-8">
              <Link href="/dashboard/links" className="flex items-center gap-2 text-primary hover:underline mb-4">
                <ArrowLeft className="h-4 w-4" />
                Back to Links
              </Link>
              <h1 className="text-3xl font-bold mb-2">Edit Link</h1>
              <p className="text-muted-foreground">Update your link details</p>
            </div>

            {/* Form Card */}
            <Card className="max-w-2xl p-8 border-border/50 bg-card/50 backdrop-blur">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium mb-2">
                    Link Title
                  </label>
                  <Input
                    id="title"
                    name="title"
                    type="text"
                    placeholder="e.g., My Portfolio"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="transition-smooth"
                  />
                </div>

                <div>
                  <label htmlFor="url" className="block text-sm font-medium mb-2">
                    URL
                  </label>
                  <Input
                    id="url"
                    name="url"
                    type="url"
                    placeholder="https://example.com"
                    value={formData.url}
                    onChange={handleChange}
                    required
                    className="transition-smooth"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Add a description for this link..."
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth"
                  >
                    {isLoading ? "Saving..." : "Save Changes"}
                  </Button>
                  <Link href="/dashboard/links" className="flex-1">
                    <Button type="button" variant="outline" className="w-full transition-smooth bg-transparent">
                      Cancel
                    </Button>
                  </Link>
                </div>

                <div className="border-t border-border pt-6">
                  <Button
                    type="button"
                    onClick={handleDelete}
                    disabled={isLoading}
                    variant="ghost"
                    className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Link
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
