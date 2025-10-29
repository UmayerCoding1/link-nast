"use client"

import { ExternalLink } from "lucide-react"
import { Card } from "@/components/ui/card"

interface ProfileLinkCardProps {
  title: string
  url: string
  icon?: string
}

export function ProfileLinkCard({ title, url, icon }: ProfileLinkCardProps) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="block">
      <Card className="p-4 border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 hover:shadow-lg transition-smooth cursor-pointer group">
        <div className="flex items-center justify-between">
          <span className="font-medium text-lg group-hover:text-primary transition-smooth">{title}</span>
          <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-smooth" />
        </div>
      </Card>
    </a>
  )
}
