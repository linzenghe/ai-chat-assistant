"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Eye, Trash2 } from "lucide-react"

interface UserRecord {
  id: string
  name: string
  type: "registered" | "guest"
  conversations: number
  lastActive: string
  history: { title: string; messages: { role: string; content: string }[] }[]
}

const mockUsers: UserRecord[] = [
  {
    id: "u1", name: "小明", type: "registered", conversations: 12, lastActive: "2 分钟前",
    history: [
      { title: "女朋友生气了怎么办", messages: [
        { role: "user", content: "女朋友因为我忘了纪念日生气了，怎么道歉？" },
        { role: "assistant", content: "【温暖体贴版】\n亲爱的，我知道纪念日对你很重要，是我疏忽了。我不想找借口，因为你值得被认真对待..." },
      ]},
    ],
  },
  {
    id: "u2", name: "Alice", type: "registered", conversations: 8, lastActive: "10 分钟前",
    history: [
      { title: "如何拒绝领导加班", messages: [
        { role: "user", content: "领导让我周末加班，但我有家庭聚会" },
        { role: "assistant", content: "【正式得体版】\n领导您好，感谢您的信任。这个周末我之前已有家庭安排..." },
      ]},
    ],
  },
  {
    id: "u3", name: "Guest_x82a", type: "guest", conversations: 3, lastActive: "1 小时前",
    history: [],
  },
]

export function AdminUsers() {
  const [users, setUsers] = useState<UserRecord[]>(mockUsers)
  const [viewUser, setViewUser] = useState<UserRecord | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-foreground">{"用户管理"}</h1>
      <Card className="border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{"昵称"}</TableHead>
                <TableHead>{"类型"}</TableHead>
                <TableHead>{"对话数"}</TableHead>
                <TableHead className="hidden md:table-cell">{"最后活跃"}</TableHead>
                <TableHead className="text-right">{"操作"}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium text-card-foreground">{u.name}</TableCell>
                  <TableCell>
                    <Badge variant={u.type === "registered" ? "default" : "secondary"}>
                      {u.type === "registered" ? "注册用户" : "访客"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{u.conversations}</TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{u.lastActive}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent" onClick={() => setViewUser(u)}>
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent text-destructive" onClick={() => setUsers((prev) => prev.filter((x) => x.id !== u.id))}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!viewUser} onOpenChange={(o) => !o && setViewUser(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{viewUser?.name}{" 的历史对话"}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh]">
            {viewUser?.history.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">{"暂无对话记录"}</p>}
            {viewUser?.history.map((h, i) => (
              <div key={i} className="mb-4 rounded-lg border border-border p-3">
                <p className="mb-2 text-sm font-medium text-card-foreground">{h.title}</p>
                <div className="flex flex-col gap-2">
                  {h.messages.map((m, j) => (
                    <div key={j} className={`rounded-lg px-3 py-2 text-sm ${m.role === "user" ? "bg-primary/10 text-foreground" : "bg-secondary text-secondary-foreground"}`}>
                      <span className="mb-1 block text-[11px] font-medium text-muted-foreground">{m.role === "user" ? "用户" : "HighEQ"}</span>
                      {m.content}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  )
}
