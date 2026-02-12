import { D1Database } from '@cloudflare/workers-types';

export interface Env {
  high_eq_db: D1Database
  CORS_ORIGIN: string
  ADMIN_JWT_SECRET: string
}

// ---- DB Row Types ----

export interface AdminUserRow {
  id: number
  username: string
  password: string
  created_at: string
  updated_at: string
}

export interface SceneRow {
  id: number
  value: string
  name: string
  description: string
  icon: string
  sort_order: number
  enabled: number
  created_at: string
  updated_at: string
}

export interface SceneTagRow {
  id: number
  scene_id: number
  label: string
  sort_order: number
}

export interface ToneRow {
  id: number
  value: string
  label: string
  sort_order: number
  enabled: number
  created_at: string
}

export interface PromptRow {
  id: number
  name: string
  scene_id: number | null
  tone_id: number | null
  content: string
  active: number
  created_at: string
  updated_at: string
}

export interface UserRow {
  id: string
  name: string
  type: "registered" | "guest"
  created_at: string
  last_active: string
}

export interface ConversationRow {
  id: string
  user_id: string
  title: string
  scene: string
  created_at: string
  updated_at: string
}

export interface MessageRow {
  id: string
  conversation_id: string
  role: "user" | "assistant"
  content: string
  tones: string | null
  created_at: string
}

export interface CaseRow {
  id: number
  scene: string
  tag: string
  user_msg: string
  bad_reply: string
  ai_reply: string
  published: number
  sort_order: number
  created_at: string
  updated_at: string
}
