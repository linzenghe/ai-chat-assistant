import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section id="cta" className="bg-primary py-20 text-center md:py-28">
      <div className="mx-auto max-w-2xl px-4">
        <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">{"告别沟通焦虑，从 HighEQ 开始"}</h2>
        <p className="mb-8 text-lg text-primary-foreground/80">{"免费使用，无需注册，即刻体验高情商回复"}</p>
        <Button size="lg" variant="secondary" asChild className="gap-2 text-base">
          <a href="/chat">
            {"立即使用"}
            <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  )
}
