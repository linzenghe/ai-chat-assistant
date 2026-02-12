"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2 } from "lucide-react"

interface Scene {
  id: string
  name: string
  description: string
  icon: string
  tags: string[]
  enabled: boolean
}

const initialScenes: Scene[] = [
  { id: "1", name: "情侣聊天", description: "道歉、哄人、暧昧、冷战破冰", icon: "Heart", tags: ["道歉", "哄人", "暧昧升温", "冷战破冰"], enabled: true },
  { id: "2", name: "职场沟通", description: "向上汇报、同事协作、拒绝需求、请假", icon: "Briefcase", tags: ["向上汇报", "同事协作", "拒绝需求", "请假"], enabled: true },
  { id: "3", name: "客户沟通", description: "报价解释、催款、售后安抚、跟进客户", icon: "Handshake", tags: ["报价解释", "催款", "售后安抚", "跟进"], enabled: true },
  { id: "4", name: "日常社交", description: "拒绝邀请、圆场、寒暄、回消息", icon: "Users", tags: ["拒绝邀请", "圆场", "寒暄", "回消息"], enabled: true },
  { id: "5", name: "吐槽大会", description: "日常吐槽、幽默回怼、段子手模式", icon: "Flame", tags: ["日常吐槽", "幽默回怼", "段子手"], enabled: true },
]

export function AdminScenes() {
  const [scenes, setScenes] = useState<Scene[]>(initialScenes)
  const [editing, setEditing] = useState<Scene | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ name: "", description: "", icon: "", tags: "" })

  const openNew = () => {
    setEditing(null)
    setForm({ name: "", description: "", icon: "", tags: "" })
    setDialogOpen(true)
  }

  const openEdit = (s: Scene) => {
    setEditing(s)
    setForm({ name: s.name, description: s.description, icon: s.icon, tags: s.tags.join(", ") })
    setDialogOpen(true)
  }

  const handleSave = () => {
    const tags = form.tags.split(/[,，]/).map((t) => t.trim()).filter(Boolean)
    if (editing) {
      setScenes((prev) => prev.map((s) => (s.id === editing.id ? { ...s, name: form.name, description: form.description, icon: form.icon, tags } : s)))
    } else {
      setScenes((prev) => [...prev, { id: String(Date.now()), name: form.name, description: form.description, icon: form.icon, tags, enabled: true }])
    }
    setDialogOpen(false)
  }

  const handleDelete = (id: string) => {
    setScenes((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{"场景管理"}</h1>
        <Button onClick={openNew} className="gap-2"><Plus className="h-4 w-4" />{"添加场景"}</Button>
      </div>
      <Card className="border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{"名称"}</TableHead>
                <TableHead className="hidden md:table-cell">{"描述"}</TableHead>
                <TableHead className="hidden md:table-cell">{"图标"}</TableHead>
                <TableHead>{"标签"}</TableHead>
                <TableHead>{"状态"}</TableHead>
                <TableHead className="text-right">{"操作"}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scenes.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium text-card-foreground">{s.name}</TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{s.description}</TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{s.icon}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {s.tags.map((t) => <Badge key={t} variant="secondary" className="text-[11px]">{t}</Badge>)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={s.enabled ? "default" : "outline"} className={s.enabled ? "" : "bg-transparent"}>{s.enabled ? "启用" : "禁用"}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent" onClick={() => openEdit(s)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent text-destructive" onClick={() => handleDelete(s.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "编辑场景" : "添加场景"}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-2">
              <Label>{"名称"}</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="例如：情侣聊天" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>{"描述"}</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="场景描述" rows={2} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>{"图标名称"}</Label>
              <Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="例如：Heart, Briefcase" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>{"标签（逗号分隔）"}</Label>
              <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="道歉, 哄人, 暧昧升温" />
            </div>
            <Button onClick={handleSave} disabled={!form.name.trim()}>{"保存"}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
