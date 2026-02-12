"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { LayoutDashboard, Theater, FileText, Users, BookOpen, LogOut, PanelLeft } from "lucide-react"
import { useAdminAuth } from "@/lib/admin-auth"
import { useState } from "react"

const NAV_ITEMS = [
  { label: "仪表盘", href: "/admin", icon: LayoutDashboard },
  { label: "场景管理", href: "/admin/scenes", icon: Theater },
  { label: "Prompt 管理", href: "/admin/prompts", icon: FileText },
  { label: "用户管理", href: "/admin/users", icon: Users },
  { label: "案例管理", href: "/admin/cases", icon: BookOpen },
]

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const { logout } = useAdminAuth()

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-4">
        <Image src="/logo.png" alt="HighEQ" width={28} height={28} className="rounded-md" style={{ width: "28px", height: "auto" }} />
        <span className="bg-gradient-to-r from-[#a497ff] to-[#4e3afd] bg-clip-text text-base font-bold leading-normal text-transparent">
          {"HighEQ"}
        </span>
        <span className="text-xs text-muted-foreground">{"Admin"}</span>
      </div>

      <ScrollArea className="flex-1 px-3 py-3">
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      <div className="border-t border-border px-3 py-3">
        <Button variant="ghost" className="w-full justify-start gap-3 bg-transparent text-muted-foreground" onClick={logout}>
          <LogOut className="h-4 w-4" />
          {"退出登录"}
        </Button>
      </div>
    </div>
  )
}

export function AdminSidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <aside className="hidden w-[240px] flex-col border-r border-border md:flex">
        <SidebarNav />
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild className="absolute left-3 top-3 z-10 md:hidden">
          <Button variant="ghost" size="icon" className="h-9 w-9 bg-transparent"><PanelLeft className="h-5 w-5" /></Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[240px] p-0">
          <SidebarNav onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  )
}
