"use client"

import { CheckCircle2 } from "lucide-react"

const benefits = [
  "Practice anytime, anywhere — no scheduling required",
  "Get instant, objective feedback after every session",
  "Build confidence through realistic conversation simulations",
  "Track your progress and see measurable improvement"
]

export function About() {
  return (
    <section id="about" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text content */}
          <div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Podium AI?
            </h2>
            <p className="mb-6 text-lg text-muted-foreground">
              Traditional speaking practice is expensive, inconvenient, and often unrealistic. Human coaches cost hundreds per hour, friends give biased feedback, and practicing alone doesn&apos;t prepare you for real pressure.
            </p>
            <p className="mb-8 text-lg text-muted-foreground">
              Podium AI changes everything. Our AI coaches sound human, challenge you like real interviewers would, and give you detailed, actionable feedback — all available 24/7 at a fraction of the cost.
            </p>
            
            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Visual element */}
          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-card p-8">
              <div className="flex h-full flex-col items-center justify-center">
                {/* Waveform visualization mockup */}
                <div className="mb-8 flex items-end justify-center gap-1">
                  {[40, 65, 45, 80, 55, 70, 50, 85, 60, 75, 45, 90, 55].map((height, i) => (
                    <div
                      key={i}
                      className="w-2 animate-pulse rounded-full bg-accent"
                      style={{
                        height: `${height}px`,
                        animationDelay: `${i * 100}ms`,
                        animationDuration: "1s"
                      }}
                    />
                  ))}
                </div>
                
                <div className="text-center">
                  <div className="mb-2 text-sm text-muted-foreground">Session in progress</div>
                  <div className="text-2xl font-semibold tabular-nums text-foreground">02:34</div>
                </div>
                
                {/* Coach avatar */}
                <div className="mt-8 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                    M
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">Marcus</div>
                    <div className="text-xs text-muted-foreground">Speaking...</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative glow */}
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-accent/5 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
