import { Card, CardContent } from "@/components/ui/card"
import { Brain, Zap, Palette, Shield } from "lucide-react"

const features = [
  { icon: Brain, title: "懂人心", desc: "深度理解对话语境和情感，给出真正贴心的回复" },
  { icon: Zap, title: "秒回复", desc: "输入场景即刻生成多个版本，告别打字焦虑" },
  { icon: Palette, title: "多风格", desc: "温暖、幽默、正式、卖萌……同一句话多种表达" },
  { icon: Shield, title: "不翻车", desc: "避免敏感表达和尴尬措辞，让每句话都恰到好处" },
]

export function Features() {
  return (
    <section id="features" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">{"为什么选 HighEQ"}</h2>
          <p className="text-muted-foreground">{"不只是回复生成器，更是你的沟通智囊"}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="border-border/50 bg-card text-center transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col items-center gap-3 pt-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
