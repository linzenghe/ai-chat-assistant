import type { Env, ConversationRow, MessageRow } from "../types"

// GET /api/conversations?user_id=xxx - Public: list user's conversations
export async function getConversations(env: Env, userId: string): Promise<Response> {
  const res = await env.high_eq_db.prepare(
    "SELECT * FROM conversations WHERE user_id = ? ORDER BY updated_at DESC"
  ).bind(userId).all<ConversationRow>()

  return Response.json(res.results || [])
}

// POST /api/conversations - Public: create conversation
export async function createConversation(request: Request, env: Env): Promise<Response> {
  const body = await request.json<{ id: string; user_id: string; title?: string; scene?: string }>()

  await env.high_eq_db.prepare(
    "INSERT INTO conversations (id, user_id, title, scene) VALUES (?, ?, ?, ?)"
  ).bind(body.id, body.user_id, body.title || "新对话", body.scene || "").run()

  return Response.json({ id: body.id }, { status: 201 })
}

// PUT /api/conversations/:id - Public: update title/scene
export async function updateConversation(request: Request, env: Env, id: string): Promise<Response> {
  const body = await request.json<{ title?: string; scene?: string }>()

  await env.high_eq_db.prepare(
    `UPDATE conversations SET 
      title = COALESCE(?, title), scene = COALESCE(?, scene), 
      updated_at = datetime('now') 
    WHERE id = ?`
  ).bind(body.title ?? null, body.scene ?? null, id).run()

  return Response.json({ success: true })
}

// DELETE /api/conversations/:id
export async function deleteConversation(env: Env, id: string): Promise<Response> {
  await env.high_eq_db.prepare("DELETE FROM conversations WHERE id = ?").bind(id).run()
  return Response.json({ success: true })
}

// GET /api/conversations/:id/messages - Public: get messages
export async function getMessages(env: Env, convoId: string): Promise<Response> {
  const res = await env.high_eq_db.prepare(
    "SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at"
  ).bind(convoId).all<MessageRow>()

  return Response.json(res.results || [])
}

// POST /api/conversations/:id/messages - Public: add message
export async function createMessage(request: Request, env: Env, convoId: string): Promise<Response> {
  const body = await request.json<{ id: string; role: "user" | "assistant"; content: string; tones?: string[] }>()

  await env.high_eq_db.prepare(
    "INSERT INTO messages (id, conversation_id, role, content, tones) VALUES (?, ?, ?, ?, ?)"
  ).bind(body.id, convoId, body.role, body.content, body.tones ? JSON.stringify(body.tones) : null).run()

  await env.high_eq_db.prepare(
    "UPDATE conversations SET updated_at = datetime('now') WHERE id = ?"
  ).bind(convoId).run()

  return Response.json({ id: body.id }, { status: 201 })
}
