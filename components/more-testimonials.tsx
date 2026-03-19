"use client"

import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "OCAssistant completely changed how I manage my day. It feels like having a real personal assistant.",
    author: "Sarah M.",
    role: "Entrepreneur"
  },
  {
    quote: "I was skeptical at first, but the 5-minute setup was real. Now I can't imagine going back.",
    author: "David K.",
    role: "Product Manager"
  },
  {
    quote: "The calendar and email management alone saved me hours every week. Absolutely worth it.",
    author: "Emma L.",
    role: "Consultant"
  },
]

export function MoreTestimonials() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
          More Testimonials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-border bg-card/50 hover:border-primary/30 transition-colors duration-300"
            >
              <Quote className="w-6 h-6 text-primary/30 mb-4" />
              <p className="text-sm text-muted-foreground mb-4">
                {testimonial.quote}
              </p>
              <div>
                <div className="text-sm font-medium text-foreground">{testimonial.author}</div>
                <div className="text-xs text-muted-foreground">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
