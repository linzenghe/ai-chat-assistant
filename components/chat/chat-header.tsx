"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Briefcase, Handshake, Users, Flame } from "lucide-react"
import { SCENES } from "@/lib/chat-types"
import type { LucideIcon } from "lucide-react"

const ICON_MAP: Record<string, LucideIcon> = { Heart, Briefcase, Handshake, Users, Flame }

interface Props {
  scene: string
  onSceneChange: (v: string) => void
}

export function ChatHeader({ scene, onSceneChange }: Props) {
  return (
    <header className="flex items-center gap-3 border-b border-border bg-card px-4 py-2.5 pl-14 md:pl-4">
      <span className="text-xs text-muted-foreground">{"场景："}</span>
      <Select value={scene} onValueChange={onSceneChange}>
        <SelectTrigger className="h-8 w-auto min-w-[120px] gap-2 border-border/50 bg-secondary/50 text-xs [&>svg:last-child]:shrink-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SCENES.map((s) => {
            const Icon = ICON_MAP[s.icon]
            return (
              <SelectItem key={s.value} value={s.value}>
                <span className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {s.label}
                </span>
              </SelectItem>
            )
          })}
        </SelectContent>
      </Select>
    </header>
  )
}
