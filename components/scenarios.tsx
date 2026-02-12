import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Briefcase, Handshake, Users, Flame } from "lucide-react"

const ICON_MAP: Record<string, typeof Heart> = { Heart, Briefcase, Handshake, Users, Flame }

const scenes = [
  { title: "情侣聊天", icon: "Heart", description: "道歉、哄人、暧昧、冷战破冰", bg: "bg-pink-100", color: "text-pink-600", examples: ["道歉", "哄人", "暧昧升温", "冷战破冰"] },
  { title: "职场沟通", icon: "Briefcase", description: "向上汇报、同事协作、拒绝需求、请假", bg: "bg-blue-100", color: "text-blue-600", examples: ["向上汇报", "同事协作", "拒绝需求", "请假"] },
  { title: "客户沟通", icon: "Handshake", description: "报价解释、催款、售后安抚、跟进客户", bg: "bg-amber-100", color: "text-amber-600", examples: ["报价解释", "催款", "售后安抚", "跟进"] },
  { title: "日常社交", icon: "Users", description: "拒绝邀请、圆场、寒暄、回消息", bg: "bg-emerald-100", color: "text-emerald-600", examples: ["拒绝邀请", "圆场", "寒暄", "回消息"] },
  { title: "吐槽大会", icon: "Flame", description: "日常吐槽、幽默回怼、段子手模式", bg: "bg-orange-100", color: "text-orange-600", examples: ["日常吐槽", "幽默回怼", "段子手"] },
]

export function Scenarios() {
  return (
    <section id="scenarios" className="bg-background pb-20 pt-8 md:pb-28 md:pt-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">{"覆盖你的每一个沟通场景"}</h2>
          <p className="text-muted-foreground">{"无论你在什么沟通场景，HighEQ 都能帮你找到最合适的表达方式"}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {scenes.map((s) => {
            const Icon = ICON_MAP[s.icon]
            return (
              <Card key={s.title} className="border-border/50 bg-card transition-shadow hover:shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${s.bg}`}>
                      <Icon className={`h-5 w-5 ${s.color}`} />
                    </div>
                    <CardTitle className="text-lg text-card-foreground">{s.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.examples.map((ex) => (
                      <span key={ex} className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">{ex}</span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
