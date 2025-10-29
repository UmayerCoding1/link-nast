"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Plus, LinkIcon, Eye, Clock as Click, Menu, X } from "lucide-react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { LinksList } from "@/components/links-list"

export default function DashboardPage() {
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

  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0)
  const totalViews = links.reduce((sum, link) => sum + link.views, 0)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <DashboardSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <div className="flex-1">
          {/* Mobile Header */}
          <div className="lg:hidden border-b border-border bg-card/50 backdrop-blur p-4 flex items-center justify-between">
            <h1 className="font-bold text-lg">Dashboard</h1>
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
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back! Manage your links and track performance</p>
              </div>
              <Link href="/dashboard/links/new">
                <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth w-full sm:w-auto">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Link
                </Button>
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Links</p>
                    <p className="text-3xl font-bold">{links.length}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <LinkIcon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                    <p className="text-3xl font-bold">{totalViews.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Eye className="h-6 w-6 text-secondary" />
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Clicks</p>
                    <p className="text-3xl font-bold">{totalClicks.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Click className="h-6 w-6 text-accent" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Links Section */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Your Links</h2>
              {links.length > 0 ? (
                <LinksList links={links} />
              ) : (
                <Card className="p-12 text-center border-border/50 bg-card/50 backdrop-blur">
                  <LinkIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No links yet</h3>
                  <p className="text-muted-foreground mb-6">Create your first link to get started</p>
                  <Link href="/dashboard/links/new">
                    <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Link
                    </Button>
                  </Link>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
