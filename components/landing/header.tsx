"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mic } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-accent">
            <Mic className="size-4 text-accent-foreground" />
          </div>
          <span className="text-lg font-semibold text-foreground">Podium AI</span>
        </Link>
        
        <nav className="hidden items-center gap-8 md:flex">
          <Link 
            href="#features" 
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Features
          </Link>
          <Link 
            href="#about" 
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
        </nav>
        
        <Button variant="outline" size="sm" className="border-border bg-secondary hover:bg-secondary/80">
          Log in
        </Button>
      </div>
    </header>
  )
}
