"use client"

import React from "react"

import { useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"
import { TONES } from "@/lib/chat-types"

interface Props {
  value: string
  onChange: (v: string) => void
  onSend: () => void
  disabled?: boolean
  selectedTones: string[]
  onToneToggle: (tone: string) => void
}

export function ChatInput({ value, onChange, onSend, disabled, selectedTones, onToneToggle }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const adjustHeight = useCallback(() => {
    const ta = textareaRef.current
    if (ta) {
      ta.style.height = "auto"
      ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`
    }
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (value.trim() && !disabled) onSend()
    }
  }

  return (
    <div className="border-t border-border bg-card px-3 pb-3 pt-2 md:px-4">
      <div className="mb-2 flex flex-wrap gap-1.5">
        {TONES.map((t) => (
          <button
            type="button"
            key={t.value}
            onClick={() => onToneToggle(t.value)}
            className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedTones.includes(t.value)
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => { onChange(e.target.value); adjustHeight() }}
          onKeyDown={handleKeyDown}
          placeholder="描述你的沟通场景，例如：女朋友生气了，我该怎么哄..."
          rows={1}
          disabled={disabled}
          className="scrollbar-hide w-full resize-none rounded-xl border border-border bg-background px-4 py-3 pr-12 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
        />
        <Button
          size="icon"
          disabled={!value.trim() || disabled}
          onClick={onSend}
          className="absolute bottom-3 right-2 h-8 w-8 rounded-lg transition-all"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
      <p className="mt-1.5 text-center text-[11px] text-muted-foreground">
        {"HighEQ 可能会生成不准确的内容，请结合实际情况使用"}
      </p>
    </div>
  )
}
