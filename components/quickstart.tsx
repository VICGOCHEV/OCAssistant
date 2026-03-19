"use client"

import { useState } from "react"
import { Check, Copy, Terminal, MessageSquare } from "lucide-react"

const workloadModes = ["Personal tasks", "Personal + Business", "Personal + Business + Team"]
const messengers = ["WhatsApp", "iMessage", "Telegram", "Discord", "Signal"]

export function QuickStart() {
  const [copied, setCopied] = useState(false)
  const [selectedMode, setSelectedMode] = useState(0)
  const [selectedMessenger, setSelectedMessenger] = useState(0)

  const installCommand = "curl -fsSL https://ocassistant.ai/install.sh | bash"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="quickstart" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
          Quick Start
        </h2>
        
        <h3 className="text-xl font-semibold text-foreground mb-8">
          Installation Guide — 4 Steps (5 Minutes)
        </h3>

        <div className="space-y-8">
          {/* Step 1 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">1</span>
            </div>
            <div className="flex-1">
              <p className="text-foreground mb-4">
                Open Spotlight Search on your Mac, type "Terminal", and open it.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">2</span>
            </div>
            <div className="flex-1">
              <p className="text-foreground mb-4">
                Copy and paste the command below and confirm installation permissions.
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                (The assistant will be deployed on a separate server.)
              </p>
              
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground font-mono">Terminal</span>
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-green-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-6 font-mono text-sm overflow-x-auto">
                  <div className="flex items-center gap-2">
                    <span className="text-primary">$</span>
                    <span className="text-foreground">{installCommand}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">3</span>
            </div>
            <div className="flex-1">
              <p className="text-foreground mb-4">
                Choose one of three workload modes for your AI assistant:
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {workloadModes.map((mode, index) => (
                  <button
                    key={mode}
                    onClick={() => setSelectedMode(index)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedMode === index
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <p className="text-foreground mb-4">
                Choose the messenger where you want to communicate with the assistant:
              </p>
              <div className="flex flex-wrap gap-2">
                {messengers.map((messenger, index) => (
                  <button
                    key={messenger}
                    onClick={() => setSelectedMessenger(index)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedMessenger === index
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {messenger}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">4</span>
            </div>
            <div className="flex-1">
              <p className="text-foreground mb-6">
                Give your assistant a name and explain, in a chat format, what tasks you want it to handle.
              </p>
            </div>
          </div>
        </div>

        {/* Example First Message */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-foreground mb-6">
            Example First Message
          </h3>
          
          <div className="space-y-4">
            {/* User message */}
            <div className="flex justify-end">
              <div className="max-w-md rounded-2xl rounded-br-sm bg-primary text-primary-foreground p-4">
                <p className="text-sm mb-3">Hi bro, your name is Sonny, my name is Brandon.</p>
                <p className="text-sm mb-2">Here are the first things I want you to start managing:</p>
                <ul className="text-sm space-y-1">
                  <li>My schedule — ask me everything you need to know to keep it organized</li>
                  <li>My workouts and nutrition — learn everything needed and track my progress</li>
                  <li>My business tasks — reporting and research for a new project</li>
                </ul>
              </div>
            </div>

            {/* Assistant reply */}
            <div className="flex justify-start">
              <div className="max-w-md rounded-2xl rounded-bl-sm bg-secondary text-foreground p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Assistant</span>
                </div>
                <p className="text-sm mb-3">Hi Brandon! Got it. I'm Jarvis.</p>
                <p className="text-sm">
                  Give me a couple of minutes and I'll come back with a list of questions about your schedule.
                  You might also want to give me access to your calendar or planner right away.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
