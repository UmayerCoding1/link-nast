"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { LinksList } from "@/components/links-list"
import { Plus, Menu, X } from "lucide-react"

export default function LinksPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [links, setLinks] = useState([
    { id: 1, title: "My Portfolio", url: "https://example.com", clicks: 234, views: 1200, created: "2025-01-15" },
    {
      id: 2,
      title: "YouTube Channel",
      url: "https://youtube.com/@example",
      clicks: 567,
      views: 2100,
      created: "2025-01-10",
    },
    {
      id: 3,
      title: "Instagram",
      url: "https://instagram.com/example",
      clicks: 890,
      views: 3400,
      created: "2025-01-05",
    },
  ])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="flex">
        <DashboardSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1">
          {/* Mobile Header */}
          <div className="lg:hidden border-b border-border bg-card/50 backdrop-blur p-4 flex items-center justify-between">
            <h1 className="font-bold text-lg">Links</h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div className="p-4 sm:p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Your Links</h1>
                <p className="text-muted-foreground">Manage and organize all your links in one place</p>
              </div>
              <Link href="/dashboard/links/new">
                <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth w-full sm:w-auto">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Link
                </Button>
              </Link>
            </div>

            {/* Links List */}
            {links.length > 0 ? (
              <LinksList links={links} />
            ) : (
              <Card className="p-12 text-center border-border/50 bg-card/50 backdrop-blur">
                <div className="text-muted-foreground mb-4 text-5xl">🔗</div>
                <h3 className="text-lg font-semibold mb-2">No links yet</h3>
                <p className="text-muted-foreground mb-6">Start by creating your first link</p>
                <Link href="/dashboard/links/new">
                  <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Link
                  </Button>
                </Link>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
