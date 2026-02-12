import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[85vh] flex-col items-center justify-center bg-secondary/40 px-4 pt-16 text-center">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <Image
          src="/logo.png"
          alt="HighEQ"
          width={96}
          height={96}
          className="rounded-2xl shadow-lg"
          style={{ width: "96px", height: "auto" }}
        />
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <Sparkles className="h-4 w-4" />
          {"AI 驱动的高情商回复助手"}
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {"说对话，让沟通"}
          <span className="bg-gradient-to-r from-[#a497ff] to-[#4e3afd] bg-clip-text text-transparent">{"不再翻车"}</span>
        </h1>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {"无论是情侣间的甜言蜜语，还是职场中的得体回复，HighEQ 帮你在每一个场景中找到最合适的表达方式。"}
        </p>
        <div className="flex items-center gap-4 pt-2">
          <Button size="lg" asChild className="gap-2 text-base">
            <a href="/chat">
              {"免费体验"}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="gap-2 bg-transparent text-base">
            <a href="#scenarios">{"了解场景"}</a>
          </Button>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  )
}
