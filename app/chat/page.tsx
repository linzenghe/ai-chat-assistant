import { ChatPageClient } from "@/components/chat/chat-page-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "HighEQ - 开始对话",
  description: "选择场景和语气，生成高情商回复",
}

export default function ChatPage() {
  return <ChatPageClient />
}
