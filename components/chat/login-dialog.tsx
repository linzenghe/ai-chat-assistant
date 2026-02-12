"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUser } from "@/lib/user-context"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LoginDialog({ open, onOpenChange }: Props) {
  const [name, setName] = useState("")
  const { login, loginAsGuest } = useUser()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{"欢迎使用 HighEQ"}</DialogTitle>
          <DialogDescription>{"登录以保存你的对话记录，或以访客身份体验"}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="login-name">{"昵称"}</Label>
            <Input
              id="login-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入你的昵称"
              onKeyDown={(e) => { if (e.key === "Enter" && name.trim()) { login(name.trim()); onOpenChange(false) } }}
            />
          </div>
          <Button onClick={() => { if (name.trim()) { login(name.trim()); onOpenChange(false) } }} disabled={!name.trim()}>
            {"登录"}
          </Button>
          <div className="relative text-center">
            <span className="relative z-10 bg-background px-2 text-xs text-muted-foreground">{"或者"}</span>
            <div className="absolute inset-0 top-1/2 border-t border-border" />
          </div>
          <Button variant="outline" className="bg-transparent" onClick={() => { loginAsGuest(); onOpenChange(false) }}>
            {"访客体验"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
