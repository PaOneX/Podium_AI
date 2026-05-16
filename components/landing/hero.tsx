"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Mic } from "lucide-react"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16">
      {/* Subtle grid background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/50" />
      </div>
      
      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -z-10 size-[500px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
          <Mic className="size-3.5" />
          <span>AI-Powered Voice Coaching</span>
        </div>
        
        {/* Main heading */}
        <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Train Your Voice.
          <br />
          <span className="text-accent">Own The Room.</span>
        </h1>
        
        {/* Subheading */}
        <p className="mb-10 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
          Podium AI is an AI-powered speaking coach that simulates real interviews, debates, and presentations using lifelike voice agents — and evaluates your performance like a real coach would.
        </p>
        
        {/* CTA buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button size="lg" className="gap-2 bg-foreground text-background hover:bg-foreground/90" asChild>
            <Link href="/dashboard">
              Start Practicing
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-border bg-secondary hover:bg-secondary/80" asChild>
            <Link href="#features">
              Explore Features
            </Link>
          </Button>
        </div>
        
        {/* Trust indicator */}
        <p className="mt-12 text-sm text-muted-foreground">
          No credit card required • Start practicing in seconds
        </p>
      </div>
    </section>
  )
}
