"use client"

import { 
  Calendar,
  Mail,
  Plane,
  Activity,
  Search,
  FileText,
  BarChart3,
  MessageSquare
} from "lucide-react"

const features = [
  {
    number: 1,
    icon: Calendar,
    title: "Manages your schedule",
    description: "Automatically updates your calendar and reminds you about important tasks.",
  },
  {
    number: 2,
    icon: Mail,
    title: "Handles your email",
    description: "Sends emails, checks incoming messages, sorts them, and returns with a daily summary.",
  },
  {
    number: 3,
    icon: Plane,
    title: "Makes reservations and bookings",
    description: "Books restaurants, hotels, and even purchases flight tickets.",
  },
  {
    number: 4,
    icon: Activity,
    title: "Tracks your health and activity",
    description: "Monitors your activity, workouts, and health metrics. Can connect to smart devices such as Whoop, Apple Watch, Oura Ring, Garmin, etc.",
  },
  {
    number: 5,
    icon: Search,
    title: "Performs deep research",
    description: "Can research markets or projects and generate reports in the form of documents or presentations.",
  },
  {
    number: 6,
    icon: FileText,
    title: "Manages content",
    description: "Creates a content plan and can automatically publish posts for you.",
  },
  {
    number: 7,
    icon: BarChart3,
    title: "Market analytics",
    description: "Analyzes market data, filters news, and evaluates the potential movement of stocks and other financial assets.",
  },
  {
    number: 8,
    icon: MessageSquare,
    title: "Chat-based communication",
    description: "All interaction happens in any chat you prefer. You can also assign tasks or reply using voice messages.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-balance">
          What It Does
        </h2>

        <div className="space-y-6">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="flex gap-4 p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">{feature.number}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <feature.icon className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-lg text-muted-foreground">
          And dozens — even hundreds — of other responsibilities it can take over.
          <br />
          Just give it a task in chat, and it will figure out how to solve it.
        </p>
      </div>
    </section>
  )
}
