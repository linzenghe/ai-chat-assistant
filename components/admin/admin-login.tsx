"use client"

import React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Lock, User } from "lucide-react"
import { useAdminAuth } from "@/lib/admin-auth"

export function AdminLogin() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login } = useAdminAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!login(username, password)) {
      setError("用户名或密码错误")
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-secondary/30 px-4">
      <Card className="w-full max-w-sm border-border/50">
        <CardHeader className="items-center text-center">
          <Image src="/logo.png" alt="HighEQ" width={48} height={48} className="mb-2 rounded-xl" style={{ width: "48px", height: "auto" }} />
          <CardTitle className="text-xl text-card-foreground">{"后台管理系统"}</CardTitle>
          <CardDescription>{"请输入管理员账号密码登录"}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="admin-user">{"用户名"}</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="admin-user" value={username} onChange={(e) => setUsername(e.target.value)} className="pl-9" placeholder="admin" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="admin-pass">{"密码"}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="admin-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9" placeholder="********" />
              </div>
            </div>
            {error && <p className="text-center text-sm text-destructive">{error}</p>}
            <Button type="submit">{"登录"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
