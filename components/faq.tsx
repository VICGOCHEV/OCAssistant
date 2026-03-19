"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How much will the subscription cost after the trial period?",
    answer: "$29 or $49 per month, depending on the workload you choose.",
  },
  {
    question: "Where is the assistant installed?",
    answer:
      "You'll need to run a command on your computer, after which the assistant will be deployed on a separate server to keep your data secure.",
  },
  {
    question: "How do I set it up?",
    answer:
      "The entire setup happens directly inside your chosen messenger. The assistant will ask a few questions — just reply by text or voice.",
  },
  {
    question: "What if I can't install the assistant?",
    answer: "Email us and we'll help you.",
  },
  {
    question: "When do I need to pay for the assistant?",
    answer:
      "The first week is free. After that, the assistant will prompt you to make a payment and continue using it if you're satisfied.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12">
          FAQ
        </h2>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-xl px-6 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors duration-300"
            >
              <AccordionTrigger className="text-left text-sm sm:text-base font-medium text-foreground hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
