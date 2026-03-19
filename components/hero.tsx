"use client"

import { MeshGradient } from "@paper-design/shaders-react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Github } from "lucide-react"

export function Hero() {
  return (
    <section className="relative isolate min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Shader background — z-20 чтобы быть ниже overlay и контента */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        <MeshGradient
          colors={["#0a0300", "#4a1a06", "#7c3010", "#2d0e02", "#5c2208", "#3d1500", "#0f0400"]}
          speed={0.2}
          minPixelRatio={1}
          maxPixelCount={1280 * 720}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Overlay — чуть притушить сверху, сильнее снизу для перехода в следующую секцию */}
      <div className="absolute inset-0 -z-10 pointer-events-none bg-gradient-to-b from-background/50 via-background/20 to-background" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-secondary/50 backdrop-blur-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-sm text-muted-foreground">Now available for everyone</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 text-balance">
          Your Personal{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
            AI Assistant
          </span>
        </h1>

        <div className="max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200 space-y-4 text-center">
          <p className="text-lg sm:text-xl text-muted-foreground text-pretty">
            Clears your inbox, sends emails, manages your calendar, checks you in for flights.
          </p>
          <div className="inline-flex items-center px-5 py-2.5 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm">
            <span className="text-sm sm:text-base text-foreground font-medium">
              All from WhatsApp, Telegram, or any chat app you already use.
            </span>
          </div>
          <p className="text-sm text-muted-foreground text-pretty">
            Setup takes about 5 minutes. No complicated steps or technical knowledge required.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          <div className="flex flex-col items-center gap-1.5">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 glow-primary" asChild>
              <a href="#quickstart">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <span className="text-xs text-muted-foreground tracking-wide">one week for free</span>
          </div>
          <Button size="lg" variant="outline" className="gap-2 border-border hover:bg-secondary">
            <Github className="w-4 h-4" />
            View on GitHub
          </Button>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-muted-foreground animate-in fade-in slide-in-from-bottom-6 duration-700 delay-500">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-foreground">1000+</span>
            <span className="text-sm">Active Users</span>
          </div>
          <div className="w-px h-10 bg-border"></div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-foreground">99.9%</span>
            <span className="text-sm">Uptime</span>
          </div>
        </div>
      </div>
    </section>
  )
}
