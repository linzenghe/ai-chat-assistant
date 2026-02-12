"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Plus, MessageSquare, Trash2, PanelLeftClose, PanelLeft, User, LogOut } from "lucide-react"
import { useUser } from "@/lib/user-context"
import type { Conversation } from "@/lib/chat-types"

interface Props {
  conversations: Conversation[]
  activeId: string | null
  onSelect: (id: string) => void
  onNew: () => void
  onDelete: (id: string) => void
  collapsed: boolean
  onToggle: () => void
  mobileOpen: boolean
  onMobileChange: (open: boolean) => void
  onShowLogin: () => void
}

function SidebarContent({ conversations, activeId, onSelect, onNew, onDelete, collapsed, onToggle, onShowLogin, onMobileChange }: Props) {
  const { user, logout } = useUser()

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="flex items-center gap-2 border-b border-border px-3 py-3">
        <Image src="/logo.png" alt="HighEQ" width={28} height={28} className="rounded-md" style={{ width: "28px", height: "auto" }} />
        {!collapsed && (
          <span className="bg-gradient-to-r from-[#a497ff] to-[#4e3afd] bg-clip-text text-base font-bold leading-normal text-transparent">
            {"HighEQ"}
          </span>
        )}
        <Button variant="ghost" size="icon" className="ml-auto h-8 w-8 bg-transparent" onClick={onToggle}>
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </div>

      <div className="px-3 py-3">
        <Button variant="outline" className={`w-full justify-start gap-2 bg-transparent ${collapsed ? "px-2" : ""}`} onClick={() => { onNew(); onMobileChange(false) }}>
          <Plus className="h-4 w-4 shrink-0" />
          {!collapsed && "新对话"}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3">
        <div className="flex flex-col gap-1 pb-3">
          {conversations.map((c) => (
            <button
              type="button"
              key={c.id}
              onClick={() => { onSelect(c.id); onMobileChange(false) }}
              className={`group flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                activeId === c.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">{c.title}</span>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onDelete(c.id) }}
                    className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                  </button>
                </>
              )}
            </button>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t border-border px-3 py-3">
        {user ? (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
              {user.name[0]}
            </div>
            {!collapsed && (
              <>
                <div className="flex-1 truncate">
                  <p className="truncate text-sm font-medium text-card-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.type === "guest" ? "Guest" : "Registered"}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent" onClick={logout}><LogOut className="h-4 w-4" /></Button>
              </>
            )}
          </div>
        ) : (
          <Button variant="ghost" className={`w-full justify-start gap-2 bg-transparent ${collapsed ? "px-2" : ""}`} onClick={onShowLogin}>
            <User className="h-4 w-4 shrink-0" />
            {!collapsed && "Login"}
          </Button>
        )}
      </div>
    </div>
  )
}

export function ChatSidebar(props: Props) {
  return (
    <>
      <aside className={`hidden flex-col border-r border-border transition-all md:flex ${props.collapsed ? "w-[60px]" : "w-[260px]"}`}>
        <SidebarContent {...props} />
      </aside>
      <Sheet open={props.mobileOpen} onOpenChange={props.onMobileChange}>
        <SheetTrigger asChild className="absolute left-3 top-3 z-10 md:hidden">
          <Button variant="ghost" size="icon" className="h-9 w-9 bg-transparent"><PanelLeft className="h-5 w-5" /></Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[260px] p-0">
          <SidebarContent {...props} />
        </SheetContent>
      </Sheet>
    </>
  )
}
