"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Zap, BarChart3, Palette, Share2, Lock } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl  mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-accent border border-primary/20">
            <span className="text-sm font-medium text-primary">The modern link-in-bio platform</span>
          </div>

         <h1 className="text-[150px] sm:text-6xl font-bold mb-6 text-balance">
  Share all{" "}
  <span className="bg-clip-text text-transparent bg-gradient-radial from-red-300 to-secondary">
    your links
  </span>{" "}
  in one beautiful place
</h1>


          <p className="text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
            LinkNest makes it easy to create a stunning link-in-bio page. No coding required. Just add your links,
            customize your style, and share.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth w-full sm:w-auto"
              >
                Start for Free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="transition-smooth w-full sm:w-auto bg-transparent">
              View Demo
            </Button>
          </div>

          {/* Hero Image Placeholder */}
          <div className="rounded-2xl overflow-hidden border border-border bg-gradient-primary p-8 shadow-lg">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <p className="text-muted-foreground">Your beautiful link page preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful features for creators</h2>
            <p className="text-lg text-muted-foreground">Everything you need to manage and grow your audience</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Palette,
                title: "Beautiful Customization",
                description: "Choose from stunning themes or create your own custom design with our visual editor",
              },
              {
                icon: BarChart3,
                title: "Analytics & Insights",
                description: "Track clicks, views, and engagement with detailed analytics for each link",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Optimized for speed and performance. Your links load instantly",
              },
              {
                icon: Share2,
                title: "Easy Sharing",
                description: "Get a unique URL to share everywhere - Instagram, TikTok, Twitter, and more",
              },
              {
                icon: Lock,
                title: "Secure & Reliable",
                description: "Enterprise-grade security to keep your links and data safe",
              },
              {
                icon: Zap,
                title: "Real-time Updates",
                description: "Update your links instantly. Changes appear immediately for your audience",
              },
            ].map((feature, i) => (
              <Card key={i} className="p-6 hover-lift border-border/50 bg-card/50 backdrop-blur">
                <feature.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of creators using LinkNest to share their links
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth">
              Create Your LinkNest <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">LinkNest</h3>
              <p className="text-sm text-muted-foreground">The modern link-in-bio platform for creators</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-smooth">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 LinkNest. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
