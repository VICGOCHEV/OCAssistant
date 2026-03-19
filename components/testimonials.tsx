"use client"

import { useEffect, useState, useRef } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Setup OCaccictant yesterday. All I have to say is, wow. The fact that it can keep building upon itself just by talking to it is crazy. The future is already here.",
    author: "Alex Chen",
    handle: "@alexchen_dev"
  },
  {
    quote: "I tried to build my own AI assistant bots before, and I am very impressed how many hard things OCaccictant gets right. Persistent memory, persona onboarding, integrations. The result is AWESOME.",
    author: "Sarah Miller",
    handle: "@sarahmiller"
  },
  {
    quote: "Even if LLMs stopped improving, we could spend years discovering new transformative uses. OCaccictant feels like that kind of leap forward. Incredible experience.",
    author: "James Wilson",
    handle: "@jameswilson"
  },
  {
    quote: "Your context and skills live on YOUR computer, not a walled garden. It's open source. Growing community building skills. Only 30 days old and constantly improving.",
    author: "Maria Garcia",
    handle: "@mariagarcia"
  },
  {
    quote: "Managing AI sessions I can kick off anywhere, autonomously running tests on my app and capturing errors then resolving them and opening PRs... The future is here.",
    author: "David Kim",
    handle: "@davidkim"
  },
  {
    quote: "A smart model with eyes and hands at a desk with keyboard and mouse. You message it like a coworker and it does everything a person could do. That's what you have now.",
    author: "Emma Thompson",
    handle: "@emmathompson"
  },
  {
    quote: "OCaccictant is a 24/7 assistant with access to its own computer. What if there were a hundred, all running 24/7 with access to your files, calendar, everything about you...",
    author: "Michael Brown",
    handle: "@michaelbrown"
  },
  {
    quote: "After years of AI hype, I thought nothing could faze me. Then I installed OCaccictant. Design, code review, taxes, PM, content pipelines... AI as teammate, not tool.",
    author: "Lisa Anderson",
    handle: "@lisaanderson"
  },
  {
    quote: "Just shipped my first personal AI assistant. On WhatsApp. Builds my second brain while I chat. Memory moves across agents. Personal AI is getting real.",
    author: "Tom Harris",
    handle: "@tomharris"
  },
  {
    quote: "It will actually be the thing that changes everything. The fact that it's hackable and hostable on-prem will make sure tech like this dominates conventional SaaS.",
    author: "Rachel Lee",
    handle: "@rachellee"
  },
  {
    quote: "I've been running OCaccictant on my laptop for a week now. Honestly it feels like it did to run Linux vs Windows 20 years ago. You're in control.",
    author: "Chris Martin",
    handle: "@chrismartin"
  },
  {
    quote: "Got OCaccictant set up and now I have an AI assistant that lives in Telegram, remembers everything I tell her, and can actually do stuff. Meta? Maybe. Cool? Absolutely.",
    author: "Jennifer White",
    handle: "@jenniferwhite"
  },
]

export function Testimonials() {
  const [isPaused, setIsPaused] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Split testimonials into two rows
  const row1 = testimonials.slice(0, 6)
  const row2 = testimonials.slice(6, 12)

  return (
    <section id="testimonials" className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
          What People Say
        </h2>
      </div>

      <div 
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Row 1 - scrolls left */}
        <div className="flex gap-6 mb-6 overflow-hidden">
          <div 
            className={`flex gap-6 animate-scroll-left ${isPaused ? 'animation-paused' : ''}`}
            style={{ width: 'max-content' }}
          >
            {[...row1, ...row1].map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/* Row 2 - scrolls right */}
        <div className="flex gap-6 overflow-hidden">
          <div 
            className={`flex gap-6 animate-scroll-right ${isPaused ? 'animation-paused' : ''}`}
            style={{ width: 'max-content' }}
          >
            {[...row2, ...row2].map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="flex-shrink-0 w-[350px] p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors duration-300">
      <Quote className="w-8 h-8 text-primary/30 mb-4" />
      <p className="text-sm text-muted-foreground mb-4 line-clamp-4">
        {testimonial.quote}
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <span className="text-primary font-semibold text-sm">
            {testimonial.author.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <div className="text-sm font-medium text-foreground">{testimonial.author}</div>
          <div className="text-xs text-muted-foreground">{testimonial.handle}</div>
        </div>
      </div>
    </div>
  )
}
