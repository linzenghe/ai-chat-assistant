"use client"

import { useState, useCallback } from "react"
import { UserProvider, useUser } from "@/lib/user-context"
import { ChatSidebar } from "./chat-sidebar"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { ChatInput } from "./chat-input"
import { LoginDialog } from "./login-dialog"
import { TONES } from "@/lib/chat-types"
import type { Conversation, Message } from "@/lib/chat-types"

function generateId() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

function ChatApp() {
  const { user } = useUser()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [scene, setScene] = useState("couple")
  const [selectedTones, setSelectedTones] = useState<string[]>(["warm"])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)

  const activeConvo = conversations.find((c) => c.id === activeId)
  const messages = activeConvo?.messages ?? []

  const createConvo = useCallback((firstMsg: Message) => {
    const id = generateId()
    const convo: Conversation = {
      id,
      title: firstMsg.content.slice(0, 20) + (firstMsg.content.length > 20 ? "..." : ""),
      scene,
      messages: [firstMsg],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    setConversations((prev) => [convo, ...prev])
    setActiveId(id)
    return id
  }, [scene])

  const addMessage = useCallback((convoId: string, msg: Message) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convoId ? { ...c, messages: [...c.messages, msg], updatedAt: Date.now() } : c))
    )
  }, [])

  const simulateReply = useCallback(
    async (convoId: string, userContent: string) => {
      setIsTyping(true)
      await new Promise((r) => setTimeout(r, 1000 + Math.random() * 1000))

      const toneLabels = selectedTones.map((v) => TONES.find((t) => t.value === v)?.label).filter(Boolean)
      let replyContent: string

      if (toneLabels.length > 1) {
        replyContent = toneLabels
          .map((t) => `【${t}版】\n${getReplyForTone(t as string, userContent)}`)
          .join("\n\n")
      } else {
        replyContent = getReplyForTone(toneLabels[0] || "温暖体贴", userContent)
      }

      const reply: Message = { id: generateId(), role: "assistant", content: replyContent, timestamp: Date.now() }
      addMessage(convoId, reply)
      setIsTyping(false)
    },
    [selectedTones, addMessage]
  )

  const handleSend = useCallback(() => {
    if (!input.trim()) return
    if (!user) {
      setLoginOpen(true)
      return
    }

    const userMsg: Message = { id: generateId(), role: "user", content: input.trim(), timestamp: Date.now() }
    const convoId = activeId ?? createConvo(userMsg)
    if (activeId) addMessage(activeId, userMsg)
    setInput("")
    simulateReply(convoId, userMsg.content)
  }, [input, user, activeId, createConvo, addMessage, simulateReply])

  const handleCopy = useCallback((text: string) => {
    navigator.clipboard.writeText(text)
  }, [])

  const handleRegenerate = useCallback(
    (msgId: string) => {
      if (!activeId) return
      const convo = conversations.find((c) => c.id === activeId)
      if (!convo) return
      const idx = convo.messages.findIndex((m) => m.id === msgId)
      if (idx < 1) return
      const userContent = convo.messages[idx - 1].content
      setConversations((prev) =>
        prev.map((c) => (c.id === activeId ? { ...c, messages: c.messages.slice(0, idx) } : c))
      )
      simulateReply(activeId, userContent)
    },
    [activeId, conversations, simulateReply]
  )

  const handleToneToggle = useCallback((tone: string) => {
    setSelectedTones((prev) => (prev.includes(tone) ? prev.filter((t) => t !== tone) : [...prev, tone]))
  }, [])

  return (
    <div className="flex h-dvh bg-background">
      <ChatSidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNew={() => setActiveId(null)}
        onDelete={(id) => {
          setConversations((prev) => prev.filter((c) => c.id !== id))
          if (activeId === id) setActiveId(null)
        }}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((p) => !p)}
        mobileOpen={mobileOpen}
        onMobileChange={setMobileOpen}
        onShowLogin={() => setLoginOpen(true)}
      />
      <div className="flex flex-1 flex-col">
        <ChatHeader scene={scene} onSceneChange={setScene} />
        <ChatMessages messages={messages} isTyping={isTyping} onCopy={handleCopy} onRegenerate={handleRegenerate} />
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
          disabled={isTyping}
          selectedTones={selectedTones}
          onToneToggle={handleToneToggle}
        />
      </div>
      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </div>
  )
}

function getReplyForTone(tone: string, userContent: string): string {
  const base = userContent.slice(0, 15)
  const replies: Record<string, string> = {
    "温暖体贴": `我能理解你说"${base}"时的感受。每个人都会有这样的时刻，重要的是我们能坦诚面对，一起找到更好的方式。你觉得我们可以怎么一起解决呢？`,
    "幽默风趣": `哈哈关于"${base}"这个嘛，要是我说我正在写一本《如何优雅地回复消息》的书你信不信？第一章就是：永远不要已读不回。来，我们换个角度想想这事~`,
    "正式得体": `感谢你的反馈。关于"${base}"这一情况，我认为我们可以从以下几个方面来沟通和改善。首先，确认双方的核心诉求；其次，制定一个可行的方案。你觉得这样的思路如何？`,
    "直接干练": `收到。关于"${base}"，我的建议是：1. 先冷静下来 2. 明确你想要的结果 3. 直接沟通。想要什么就直说，别绕弯子。`,
    "撒娇卖萌": `人家知道啦~关于"${base}"，你别生气嘛，我是不是该请你吃顿好的来补偿一下？还是要我表演一个超级无敌可爱的道歉？嘿嘿~`,
    "冷静理性": `关于"${base}"这个问题，我们理性分析一下：这件事的核心矛盾在于沟通方式，建议双方各退一步，用事实说话。情绪化只会让问题更复杂。`,
  }
  return replies[tone] || replies["温暖体贴"]
}

export function ChatPageClient() {
  return (
    <UserProvider>
      <ChatApp />
    </UserProvider>
  )
}
