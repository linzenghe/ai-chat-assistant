"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2 } from "lucide-react"

interface CaseItem {
  id: string
  scene: string
  tag: string
  userMsg: string
  badReply: string
  aiReply: string
  published: boolean
}

const initialCases: CaseItem[] = [
  { id: "1", scene: "情侣聊天", tag: "冷战破冰", userMsg: "我觉得你根本不在乎我。", badReply: "你又开始了，我哪里不在乎你了？", aiReply: "听到你这么说我真的很难过，因为你对我来说很重要。我知道最近我做得不够好，我想好好聊聊，可以吗？", published: true },
  { id: "2", scene: "职场沟通", tag: "拒绝需求", userMsg: "这个功能你今天能加上吗？", badReply: "不行，排不开。", aiReply: "我理解这个功能很重要。目前手上有几个紧急任务排期较满，如果优先级调整的话我可以安排。要不我们一起对齐下优先级？", published: true },
]

export function AdminCases() {
  const [cases, setCases] = useState<CaseItem[]>(initialCases)
  const [editing, setEditing] = useState<CaseItem | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ scene: "情侣聊天", tag: "", userMsg: "", badReply: "", aiReply: "" })

  const openNew = () => {
    setEditing(null)
    setForm({ scene: "情侣聊天", tag: "", userMsg: "", badReply: "", aiReply: "" })
    setDialogOpen(true)
  }

  const openEdit = (c: CaseItem) => {
    setEditing(c)
    setForm({ scene: c.scene, tag: c.tag, userMsg: c.userMsg, badReply: c.badReply, aiReply: c.aiReply })
    setDialogOpen(true)
  }

  const handleSave = () => {
    if (editing) {
      setCases((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...form } : c)))
    } else {
      setCases((prev) => [...prev, { id: String(Date.now()), ...form, published: false }])
    }
    setDialogOpen(false)
  }

  const togglePublish = (id: string) => {
    setCases((prev) => prev.map((c) => (c.id === id ? { ...c, published: !c.published } : c)))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{"案例管理"}</h1>
        <Button onClick={openNew} className="gap-2"><Plus className="h-4 w-4" />{"添加案例"}</Button>
      </div>
      <Card className="border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{"场景"}</TableHead>
                <TableHead>{"标签"}</TableHead>
                <TableHead className="hidden md:table-cell">{"用户消息"}</TableHead>
                <TableHead>{"状态"}</TableHead>
                <TableHead className="text-right">{"操作"}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cases.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium text-card-foreground">{c.scene}</TableCell>
                  <TableCell><Badge variant="secondary">{c.tag}</Badge></TableCell>
                  <TableCell className="hidden max-w-[200px] truncate text-muted-foreground md:table-cell">{c.userMsg}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-7 bg-transparent px-2 text-xs" onClick={() => togglePublish(c.id)}>
                      <Badge variant={c.published ? "default" : "outline"} className={c.published ? "" : "bg-transparent"}>
                        {c.published ? "已发布" : "草稿"}
                      </Badge>
                    </Button>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent" onClick={() => openEdit(c)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent text-destructive" onClick={() => setCases((prev) => prev.filter((x) => x.id !== c.id))}><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "编辑案例" : "添加案例"}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>{"场景"}</Label>
                <Select value={form.scene} onValueChange={(v) => setForm({ ...form, scene: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="情侣聊天">{"情侣聊天"}</SelectItem>
                    <SelectItem value="职场沟通">{"职场沟通"}</SelectItem>
                    <SelectItem value="客户沟通">{"客户沟通"}</SelectItem>
                    <SelectItem value="日常社交">{"日常社交"}</SelectItem>
                    <SelectItem value="吐槽大会">{"吐槽大会"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>{"标签"}</Label>
                <Input value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} placeholder="例如：冷战破冰" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>{"用户消息"}</Label>
              <Textarea value={form.userMsg} onChange={(e) => setForm({ ...form, userMsg: e.target.value })} rows={2} placeholder="对方说了什么..." />
            </div>
            <div className="flex flex-col gap-2">
              <Label>{"普通回复（反面例子）"}</Label>
              <Textarea value={form.badReply} onChange={(e) => setForm({ ...form, badReply: e.target.value })} rows={2} placeholder="不太好的回复方式..." />
            </div>
            <div className="flex flex-col gap-2">
              <Label>{"HighEQ 回复"}</Label>
              <Textarea value={form.aiReply} onChange={(e) => setForm({ ...form, aiReply: e.target.value })} rows={3} placeholder="高情商回复..." />
            </div>
            <Button onClick={handleSave} disabled={!form.tag.trim() || !form.userMsg.trim() || !form.aiReply.trim()}>{"保存"}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
