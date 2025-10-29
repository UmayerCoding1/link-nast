"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isPublicProfile = pathname.startsWith("/profile/")
  const isAuthPage = pathname === "/login" || pathname === "/signup"
  const isDashboard = pathname.startsWith("/dashboard")

  if (isPublicProfile) return null

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl transition-smooth hover:opacity-80">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
              LN
            </div>
            <span className="hidden sm:inline">LinkNest</span>
          </Link>

          <div className="flex items-center gap-4">
            {!isAuthPage && !isDashboard && (
              <>
                <Link
                  href="#features"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Features
                </Link>
                <Link
                  href="pricing"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Pricing
                </Link>
              </>
            )}

            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="transition-smooth border border-neutral-200 dark:border-neutral-600 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-white cursor-pointer"
              >
                {theme === "dark" ? <SunIcon className="h-5 w-5 " /> : <MoonIcon className="h-5 w-5" />}
              </Button>
            )}

            {!isDashboard && (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="transition-smooth text-neutral-600 dark:text-gray-400 font-medium dark:hover:text-white cursor-pointer" >
                    Log in
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth cursor-pointer">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
