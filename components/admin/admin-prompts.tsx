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
import { Switch } from "@/components/ui/switch"
import { Plus, Pencil, Trash2 } from "lucide-react"

interface Prompt {
  id: string
  name: string
  scene: string
  tone: string
  content: string
  active: boolean
}

const initialPrompts: Prompt[] = [
  { id: "1", name: "情侣-温暖体贴", scene: "couple", tone: "warm", content: "你是一个高情商的恋爱沟通顾问，擅长用温暖、体贴的方式帮用户回复...", active: true },
  { id: "2", name: "职场-正式得体", scene: "work", tone: "formal", content: "你是一个职场沟通专家，擅长用正式、得体的方式帮助用户进行工作沟通...", active: true },
  { id: "3", name: "客户-直接干练", scene: "client", tone: "direct", content: "你是一个商务沟通专家，帮用户用简洁、专业的语言与客户沟通...", active: true },
  { id: "4", name: "吐槽-幽默风趣", scene: "roast", tone: "humor", content: "你是一个幽默大师，帮用户用风趣的方式吐槽和回怼...", active: false },
]

export function AdminPrompts() {
  const [prompts, setPrompts] = useState<Prompt[]>(initialPrompts)
  const [editing, setEditing] = useState<Prompt | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ name: "", scene: "couple", tone: "warm", content: "" })

  const openNew = () => {
    setEditing(null)
    setForm({ name: "", scene: "couple", tone: "warm", content: "" })
    setDialogOpen(true)
  }

  const openEdit = (p: Prompt) => {
    setEditing(p)
    setForm({ name: p.name, scene: p.scene, tone: p.tone, content: p.content })
    setDialogOpen(true)
  }

  const handleSave = () => {
    if (editing) {
      setPrompts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...form } : p)))
    } else {
      setPrompts((prev) => [...prev, { id: String(Date.now()), ...form, active: true }])
    }
    setDialogOpen(false)
  }

  const toggleActive = (id: string) => {
    setPrompts((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{"Prompt 管理"}</h1>
        <Button onClick={openNew} className="gap-2"><Plus className="h-4 w-4" />{"添加 Prompt"}</Button>
      </div>
      <Card className="border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{"名称"}</TableHead>
                <TableHead>{"场景"}</TableHead>
                <TableHead>{"语气"}</TableHead>
                <TableHead className="hidden md:table-cell">{"内容预览"}</TableHead>
                <TableHead>{"启用"}</TableHead>
                <TableHead className="text-right">{"操作"}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prompts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium text-card-foreground">{p.name}</TableCell>
                  <TableCell><Badge variant="secondary">{p.scene}</Badge></TableCell>
                  <TableCell><Badge variant="outline" className="bg-transparent">{p.tone}</Badge></TableCell>
                  <TableCell className="hidden max-w-[200px] truncate text-muted-foreground md:table-cell">{p.content}</TableCell>
                  <TableCell><Switch checked={p.active} onCheckedChange={() => toggleActive(p.id)} /></TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent" onClick={() => openEdit(p)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent text-destructive" onClick={() => setPrompts((prev) => prev.filter((x) => x.id !== p.id))}><Trash2 className="h-3.5 w-3.5" /></Button>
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
            <DialogTitle>{editing ? "编辑 Prompt" : "添加 Prompt"}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-2">
              <Label>{"名称"}</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Prompt 名称" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>{"场景"}</Label>
                <Select value={form.scene} onValueChange={(v) => setForm({ ...form, scene: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="couple">{"情侣聊天"}</SelectItem>
                    <SelectItem value="work">{"职场沟通"}</SelectItem>
                    <SelectItem value="client">{"客户沟通"}</SelectItem>
                    <SelectItem value="social">{"日常社交"}</SelectItem>
                    <SelectItem value="roast">{"吐槽大会"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>{"语气"}</Label>
                <Select value={form.tone} onValueChange={(v) => setForm({ ...form, tone: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="warm">{"温暖体贴"}</SelectItem>
                    <SelectItem value="humor">{"幽默风趣"}</SelectItem>
                    <SelectItem value="formal">{"正式得体"}</SelectItem>
                    <SelectItem value="direct">{"直接干练"}</SelectItem>
                    <SelectItem value="cute">{"撒娇卖萌"}</SelectItem>
                    <SelectItem value="calm">{"冷静理性"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>{"Prompt 内容"}</Label>
              <Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} placeholder="输入系统提示词..." />
            </div>
            <Button onClick={handleSave} disabled={!form.name.trim() || !form.content.trim()}>{"保存"}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
