import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, ThumbsDown, ThumbsUp } from "lucide-react"

const cases = [
  {
    scene: "情侣聊天",
    tag: "冷战破冰",
    userMsg: "我觉得你根本不在乎我。",
    badReply: "你又开始了，我哪里不在乎你了？",
    aiReply: "听到你这么说我真的很难过，因为你对我来说很重要。我知道最近我做得不够好，我想好好聊聊，可以吗？",
  },
  {
    scene: "职场沟通",
    tag: "拒绝需求",
    userMsg: "这个功能你今天能加上吗？",
    badReply: "不行，排不开。",
    aiReply: "我理解这个功能很重要。目前手上有几个紧急任务排期较满，如果优先级调整的话我可以安排。要不我们一起对齐下优先级？",
  },
]

export function Cases() {
  return (
    <section id="cases" className="bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">{"看看 HighEQ 怎么回"}</h2>
          <p className="text-muted-foreground">{"真实场景，对比回复效果"}</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {cases.map((c) => (
            <Card key={c.tag} className="border-border/50 bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{c.scene}</Badge>
                  <Badge variant="outline" className="bg-transparent">{c.tag}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex items-start gap-3 rounded-lg bg-secondary/60 p-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div><p className="text-xs text-muted-foreground">{"对方说："}</p><p className="text-sm text-card-foreground">{c.userMsg}</p></div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                  <ThumbsDown className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  <div><p className="text-xs text-muted-foreground">{"普通回复："}</p><p className="text-sm text-card-foreground">{c.badReply}</p></div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3">
                  <ThumbsUp className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div><p className="text-xs text-muted-foreground">{"HighEQ 建议："}</p><p className="text-sm text-card-foreground">{c.aiReply}</p></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
