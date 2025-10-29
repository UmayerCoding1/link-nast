"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Share2, Copy, ExternalLink } from "lucide-react"

interface ProfileLink {
  id: number
  title: string
  url: string
  icon?: string
}

export default function PublicProfilePage({ params }: { params: { username: string } }) {
  const [copied, setCopied] = useState(false)

  // Mock user data - in production, this would come from the database
  const userProfile = {
    username: params.username,
    name: "Sarah Anderson",
    bio: "Content creator | Designer | Coffee enthusiast ☕",
    avatar: "/diverse-profile-avatars.png",
    links: [
      { id: 1, title: "My Portfolio", url: "https://example.com" },
      { id: 2, title: "YouTube Channel", url: "https://youtube.com/@example" },
      { id: 3, title: "Instagram", url: "https://instagram.com/example" },
      { id: 4, title: "Twitter", url: "https://twitter.com/example" },
      { id: 5, title: "Newsletter", url: "https://newsletter.example.com" },
    ],
  }

  const profileUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/profile/${userProfile.username}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      {/* Header with Share Button */}
      <div className="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
              LN
            </div>
            <span className="hidden sm:inline">LinkNest</span>
          </div>
          <Button onClick={copyToClipboard} variant="outline" size="sm" className="transition-smooth bg-transparent">
            <Share2 className="h-4 w-4 mr-2" />
            {copied ? "Copied!" : "Share"}
          </Button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Profile Card */}
        <div className="text-center mb-12">
          {/* Avatar */}
          <div className="mb-6 flex justify-center">
            <div className="w-24 h-24 rounded-full border-4 border-primary/20 overflow-hidden bg-muted flex items-center justify-center">
              <img
                src={userProfile.avatar || "/placeholder.svg"}
                alt={userProfile.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Name and Bio */}
          <h1 className="text-4xl font-bold mb-2">{userProfile.name}</h1>
          <p className="text-lg text-muted-foreground mb-6 max-w-md mx-auto">{userProfile.bio}</p>

          {/* Profile URL */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 mb-8">
            <span className="text-sm text-muted-foreground">linkne.st/{userProfile.username}</span>
            <button
              onClick={copyToClipboard}
              className="p-1 hover:bg-muted rounded transition-smooth"
              title="Copy profile URL"
            >
              <Copy className="h-4 w-4 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
        </div>

        {/* Links Section */}
        <div className="space-y-3 mb-12">
          {userProfile.links.map((link) => (
            <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="block">
              <Card className="p-4 border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 hover:shadow-lg transition-smooth cursor-pointer group">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-lg group-hover:text-primary transition-smooth">{link.title}</span>
                  <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-smooth" />
                </div>
              </Card>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground border-t border-border/50 pt-8">
          <p>
            Created with{" "}
            <a href="/" className="text-primary hover:underline transition-smooth">
              LinkNest
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
