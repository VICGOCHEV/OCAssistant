import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Testimonials } from "@/components/testimonials"
import { QuickStart } from "@/components/quickstart"
import { Features } from "@/components/features"
import { MoreTestimonials } from "@/components/more-testimonials"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Testimonials />
      <QuickStart />
      <Features />
      <MoreTestimonials />
      <FAQ />
      <Footer />
    </main>
  )
}
