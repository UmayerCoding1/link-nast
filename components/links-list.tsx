"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, Clock as Click, Edit2, Trash2, Copy } from "lucide-react"

interface LinkItem {
  id: number
  title: string
  url: string
  clicks: number
  views: number
  created: string
}

interface LinksListProps {
  links: LinkItem[]
}

export function LinksList({ links }: LinksListProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-3">
      {links.map((link) => (
        <Card
          key={link.id}
          className="p-4 border-border/50 bg-card/50 backdrop-blur hover:border-border/80 transition-smooth"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg mb-1 truncate">{link.title}</h3>
              <p className="text-sm text-muted-foreground truncate">{link.url}</p>
              <p className="text-xs text-muted-foreground mt-2">Created {link.created}</p>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 text-sm">
                <Eye className="h-4 w-4 text-secondary" />
                <span className="font-medium">{link.views}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Click className="h-4 w-4 text-accent" />
                <span className="font-medium">{link.clicks}</span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(link.url)}
                  className="h-8 w-8 transition-smooth"
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Link href={`/dashboard/links/${link.id}/edit`}>
                  <Button variant="ghost" size="icon" className="h-8 w-8 transition-smooth">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive transition-smooth"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
