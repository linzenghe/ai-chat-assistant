"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MessageSquare, Theater, FileText } from "lucide-react"

const stats = [
  { label: "总用户数", value: "1,286", icon: Users, change: "+12%" },
  { label: "总对话数", value: "5,432", icon: MessageSquare, change: "+8%" },
  { label: "场景数量", value: "5", icon: Theater, change: "0" },
  { label: "Prompt 模板", value: "15", icon: FileText, change: "+3" },
]

const activities = [
  { time: "2 分钟前", desc: "用户 小明 发起了一段情侣聊天对话" },
  { time: "10 分钟前", desc: "用户 Alice 使用了职场沟通场景" },
  { time: "30 分钟前", desc: "管理员更新了 客户沟通 场景的 Prompt" },
  { time: "1 小时前", desc: "新增用户 Guest_a3f2 (访客)" },
  { time: "3 小时前", desc: "管理员发布了新的实战案例" },
]

export function AdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-foreground">{"仪表盘"}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold text-card-foreground">{s.value}</p>
                <p className="text-xs text-primary">{s.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg text-card-foreground">{"最近动态"}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {activities.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="shrink-0 text-xs text-muted-foreground">{a.time}</span>
                <p className="text-sm text-card-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
