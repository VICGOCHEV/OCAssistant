"use client"

import { useState } from "react"
import Link from "next/link"
import { Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle subscription
    setEmail("")
  }

  return (
    <footer className="border-t border-border bg-card/30">
      {/* Newsletter Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Stay in the Loop
          </h3>
          <p className="text-muted-foreground mb-2">
            Get updates on new features, integrations, and lobster wisdom.
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            No spam. Unsubscribe anytime.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-secondary border-border"
              required
            />
            <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Simple Footer */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">OCAssistant</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              {new Date().getFullYear()} OCAssistant. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
