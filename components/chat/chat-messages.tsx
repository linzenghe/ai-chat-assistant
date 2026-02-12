"use client"

import { useEffect, useRef } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Copy, RefreshCw, MessageSquare } from "lucide-react"
import type { Message } from "@/lib/chat-types"

interface Props {
  messages: Message[]
  isTyping: boolean
  onCopy: (text: string) => void
  onRegenerate: (id: string) => void
}

export function ChatMessages({ messages, isTyping, onCopy, onRegenerate }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  if (messages.length === 0 && !isTyping) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
          <MessageSquare className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h3 className="mb-1 text-lg font-semibold text-foreground">{"开始对话"}</h3>
          <p className="text-sm text-muted-foreground">{"选择场景和语气标签，输入你的情况，HighEQ 会帮你生成高情商回复"}</p>
        </div>
      </div>
    )
  }

  return (
    <ScrollArea className="flex-1">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`group relative max-w-[85%] rounded-2xl px-4 py-3 ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-card-foreground"
              }`}
            >
              <div className="break-all text-sm leading-relaxed [overflow-wrap:anywhere]">
                {msg.content.split("\n").map((line, i) => (
                  <span key={`${msg.id}-${i}`}>
                    {i > 0 && <br />}
                    {line || "\u00A0"}
                  </span>
                ))}
              </div>
              {msg.role === "assistant" && (
                <div className="mt-2 flex items-center gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                  <Button variant="ghost" size="icon" className="h-7 w-7 bg-transparent" onClick={() => onCopy(msg.content)}>
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 bg-transparent" onClick={() => onRegenerate(msg.id)}>
                    <RefreshCw className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-2xl border border-border bg-card px-4 py-3">
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:0ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:150ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
