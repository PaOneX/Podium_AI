"use client"

import Link from "next/link"
import { Mic } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-accent">
              <Mic className="size-4 text-accent-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">Podium AI</span>
          </Link>
          
          <p className="text-sm text-muted-foreground">
            Train Your Voice. Own The Room.
          </p>
          
          <div className="flex items-center gap-6">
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
          </div>
        </div>
        
        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Podium AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
