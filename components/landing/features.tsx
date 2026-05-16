"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mic, Brain, TrendingUp, MessageSquare, Swords, Presentation, Zap } from "lucide-react"

const features = [
  {
    icon: Mic,
    title: "Real Voice AI",
    description: "Have natural conversations with lifelike AI voice agents. The AI talks back, challenges you, and sounds completely human."
  },
  {
    icon: Brain,
    title: "Smart Feedback",
    description: "Receive detailed analysis after every session including scores for confidence, clarity, structure, and filler word detection."
  },
  {
    icon: TrendingUp,
    title: "Track Progress",
    description: "Monitor your improvement over time with a comprehensive dashboard showing your session history and performance trends."
  }
]

const modes = [
  {
    icon: MessageSquare,
    title: "Interview Mode",
    description: "Practice with Marcus, a strict FAANG recruiter who asks tough behavioral and technical questions.",
    coach: "Marcus"
  },
  {
    icon: Swords,
    title: "Debate Mode",
    description: "Sharpen your arguments against Ava, an aggressive debate challenger who exposes weak logic.",
    coach: "Ava"
  },
  {
    icon: Presentation,
    title: "Presentation Mode",
    description: "Rehearse with Olivia, a supportive coach who plays an engaged audience member.",
    coach: "Olivia"
  },
  {
    icon: Zap,
    title: "Impromptu Mode",
    description: "Think on your feet with random topics and real-time encouragement from your AI coach.",
    coach: "Olivia"
  }
]

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to become a confident speaker
          </h2>
          <p className="text-lg text-muted-foreground">
            Our AI-powered platform gives you real practice with instant feedback
          </p>
        </div>
        
        {/* Main features grid */}
        <div className="mb-20 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border bg-card transition-colors hover:border-accent/50">
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-lg bg-accent/10">
                  <feature.icon className="size-6 text-accent" />
                </div>
                <CardTitle className="text-xl text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Practice modes section */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h3 className="mb-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            4 Practice Modes
          </h3>
          <p className="text-muted-foreground">
            Choose the scenario that matches your goals
          </p>
        </div>
        
        {/* Practice modes grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modes.map((mode) => (
            <Card key={mode.title} className="group border-border bg-card transition-all hover:border-accent/50 hover:bg-secondary/50">
              <CardHeader className="pb-3">
                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-secondary transition-colors group-hover:bg-accent/10">
                  <mode.icon className="size-5 text-muted-foreground transition-colors group-hover:text-accent" />
                </div>
                <CardTitle className="text-lg text-foreground">{mode.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="mb-3 text-sm text-muted-foreground">
                  {mode.description}
                </CardDescription>
                <span className="text-xs font-medium text-accent">
                  Coach: {mode.coach}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
