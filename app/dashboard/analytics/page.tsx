"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Menu, X } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const lineChartData = [
  { date: "Jan 1", views: 400, clicks: 240 },
  { date: "Jan 2", views: 520, clicks: 290 },
  { date: "Jan 3", views: 680, clicks: 380 },
  { date: "Jan 4", views: 750, clicks: 420 },
  { date: "Jan 5", views: 920, clicks: 550 },
  { date: "Jan 6", views: 1100, clicks: 680 },
  { date: "Jan 7", views: 1200, clicks: 750 },
]

const linkPerformanceData = [
  { name: "Portfolio", views: 1200, clicks: 234 },
  { name: "YouTube", views: 2100, clicks: 567 },
  { name: "Instagram", views: 3400, clicks: 890 },
  { name: "Twitter", views: 1800, clicks: 420 },
  { name: "Newsletter", views: 950, clicks: 180 },
]

const deviceData = [
  { name: "Mobile", value: 65, color: "hsl(var(--chart-1))" },
  { name: "Desktop", value: 30, color: "hsl(var(--chart-2))" },
  { name: "Tablet", value: 5, color: "hsl(var(--chart-3))" },
]

export default function AnalyticsDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [timeRange, setTimeRange] = useState("7d")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="flex">
        <DashboardSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1">
          {/* Mobile Header */}
          <div className="lg:hidden border-b border-border bg-card/50 backdrop-blur p-4 flex items-center justify-between">
            <h1 className="font-bold text-lg">Analytics</h1>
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
                <h1 className="text-3xl font-bold mb-2">Analytics</h1>
                <p className="text-muted-foreground">Track your link performance and audience insights</p>
              </div>
              <div className="flex gap-2">
                {["7d", "30d", "90d"].map((range) => (
                  <Button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    variant={timeRange === range ? "default" : "outline"}
                    size="sm"
                    className="transition-smooth bg-transparent"
                  >
                    {range === "7d" ? "7 Days" : range === "30d" ? "30 Days" : "90 Days"}
                  </Button>
                ))}
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                <p className="text-3xl font-bold">6,700</p>
                <p className="text-xs text-green-600 mt-2">+12% from last week</p>
              </Card>
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <p className="text-sm text-muted-foreground mb-1">Total Clicks</p>
                <p className="text-3xl font-bold">2,891</p>
                <p className="text-xs text-green-600 mt-2">+8% from last week</p>
              </Card>
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <p className="text-sm text-muted-foreground mb-1">Click Rate</p>
                <p className="text-3xl font-bold">43.1%</p>
                <p className="text-xs text-green-600 mt-2">+2.3% from last week</p>
              </Card>
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <p className="text-sm text-muted-foreground mb-1">Avg. Daily Clicks</p>
                <p className="text-3xl font-bold">412</p>
                <p className="text-xs text-green-600 mt-2">+5% from last week</p>
              </Card>
            </div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* Views & Clicks Over Time */}
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <h3 className="text-lg font-semibold mb-4">Views & Clicks Over Time</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="views" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                    <Line type="monotone" dataKey="clicks" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Link Performance */}
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <h3 className="text-lg font-semibold mb-4">Link Performance</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={linkPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="views" fill="hsl(var(--chart-1))" />
                    <Bar dataKey="clicks" fill="hsl(var(--chart-2))" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Device & Top Links */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Device Breakdown */}
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <h3 className="text-lg font-semibold mb-4">Device Breakdown</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={deviceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {deviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </Card>

              {/* Top Links Table */}
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur">
                <h3 className="text-lg font-semibold mb-4">Top Performing Links</h3>
                <div className="space-y-3">
                  {linkPerformanceData.map((link, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-smooth"
                    >
                      <div>
                        <p className="font-medium">{link.name}</p>
                        <p className="text-sm text-muted-foreground">{link.clicks} clicks</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{link.views}</p>
                        <p className="text-sm text-muted-foreground">views</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
