"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Copy, Download, Share2, Palette } from "lucide-react"

export default function LivePreviewPage() {
  const [profile, setProfile] = useState({
    name: "John Doe",
    bio: "Creator | Designer | Developer",
    avatar: "👤",
    theme: "gradient-primary",
  })

  const [links] = useState([
    { id: 1, title: "My Portfolio", url: "https://portfolio.com", icon: "🌐" },
    { id: 2, title: "YouTube Channel", url: "https://youtube.com", icon: "📺" },
    { id: 3, title: "Instagram", url: "https://instagram.com", icon: "📸" },
    { id: 4, title: "Twitter", url: "https://twitter.com", icon: "𝕏" },
  ])

  const themes = [
    { name: "Gradient", value: "gradient-primary" },
    { name: "Minimal", value: "bg-card" },
    { name: "Dark", value: "bg-slate-900" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Editor Panel */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-border/50 bg-card/50 backdrop-blur sticky top-24">
              <h3 className="font-semibold text-lg mb-6">Customize</h3>

              <div className="space-y-6">
                {/* Profile Settings */}
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <Input
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="transition-smooth"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <Input
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="transition-smooth"
                  />
                </div>

                {/* Theme Selection */}
                <div>
                  <label className="block text-sm font-medium mb-3">Theme</label>
                  <div className="grid grid-cols-3 gap-2">
                    {themes.map((theme) => (
                      <button
                        key={theme.value}
                        onClick={() => setProfile({ ...profile, theme: theme.value })}
                        className={`p-3 rounded-lg text-xs font-medium transition-smooth border-2 ${
                          profile.theme === theme.value
                            ? "border-primary bg-primary/10"
                            : "border-border/50 hover:border-border"
                        }`}
                      >
                        <Palette className="h-4 w-4 mx-auto mb-1" />
                        {theme.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-4 border-t border-border/50">
                  <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" className="w-full transition-smooth bg-transparent">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Link
                  </Button>
                  <Button variant="outline" className="w-full transition-smooth bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-2">
            <div className="flex justify-center">
              <div
                className={`w-full max-w-sm rounded-3xl border-8 border-slate-900 shadow-2xl overflow-hidden ${profile.theme}`}
              >
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-8 text-center min-h-screen flex flex-col">
                  {/* Profile Header */}
                  <div className="mb-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center text-5xl shadow-lg">
                      {profile.avatar}
                    </div>
                    <h1 className="text-2xl font-bold mb-2">{profile.name}</h1>
                    <p className="text-muted-foreground">{profile.bio}</p>
                  </div>

                  {/* Links */}
                  <div className="space-y-3 flex-1">
                    {links.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-4 rounded-xl bg-white/80 hover:bg-white shadow-md hover:shadow-lg transition-smooth hover:-translate-y-1 text-foreground font-medium"
                      >
                        <span className="mr-2">{link.icon}</span>
                        {link.title}
                      </a>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-8 pt-6 border-t border-white/20">
                    <p className="text-xs text-muted-foreground">Made with LinkNest</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
