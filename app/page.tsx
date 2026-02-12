import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Scenarios } from "@/components/scenarios"
import { Cases } from "@/components/cases"
import { Features } from "@/components/features"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Scenarios />
      <Cases />
      <Features />
      <CTA />
      <Footer />
    </main>
  )
}
