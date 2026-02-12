export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: number
}

export interface Conversation {
  id: string
  title: string
  scene: string
  messages: Message[]
  createdAt: number
  updatedAt: number
}

export const SCENES = [
  { value: "couple", label: "情侣聊天", icon: "Heart", description: "道歉、哄人、暧昧、冷战破冰", examples: ["道歉", "哄人", "暧昧升温", "冷战破冰"] },
  { value: "work", label: "职场沟通", icon: "Briefcase", description: "向上汇报、同事协作、拒绝需求、请假", examples: ["向上汇报", "同事协作", "拒绝需求", "请假"] },
  { value: "client", label: "客户沟通", icon: "Handshake", description: "报价解释、催款、售后安抚、跟进客户", examples: ["报价解释", "催款", "售后安抚", "跟进"] },
  { value: "social", label: "日常社交", icon: "Users", description: "拒绝邀请、圆场、寒暄、回消息", examples: ["拒绝邀请", "圆场", "寒暄", "回消息"] },
  { value: "roast", label: "吐槽大会", icon: "Flame", description: "日常吐槽、幽默回怼、段子手模式", examples: ["日常吐槽", "幽默回怼", "段子手"] },
] as const

export const TONES = [
  { value: "warm", label: "温暖体贴" },
  { value: "humor", label: "幽默风趣" },
  { value: "formal", label: "正式得体" },
  { value: "direct", label: "直接干练" },
  { value: "cute", label: "撒娇卖萌" },
  { value: "calm", label: "冷静理性" },
] as const
