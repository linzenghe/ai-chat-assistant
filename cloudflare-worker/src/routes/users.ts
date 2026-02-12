import type { Env, UserRow, ConversationRow, MessageRow } from "../types"
import { requireAdmin } from "../auth"

// POST /api/users - Public: register or login user
export async function upsertUser(request: Request, env: Env): Promise<Response> {
  const body = await request.json<{ id: string; name: string; type: "registered" | "guest" }>()

  await env.high_eq_db.prepare(
    `INSERT INTO users (id, name, type) VALUES (?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET last_active = datetime('now')`
  ).bind(body.id, body.name, body.type).run()

  return Response.json({ success: true })
}

// GET /api/admin/users - Admin: list all users with conversation counts
export async function getUsers(request: Request, env: Env): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const users = await env.high_eq_db.prepare(
    `SELECT u.*, COUNT(c.id) as conversation_count 
     FROM users u LEFT JOIN conversations c ON c.user_id = u.id 
     GROUP BY u.id ORDER BY u.last_active DESC`
  ).all()

  return Response.json(users.results || [])
}

// GET /api/admin/users/:id/conversations - Admin: user's conversation history
export async function getUserConversations(request: Request, env: Env, userId: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const convos = await env.high_eq_db.prepare(
    "SELECT * FROM conversations WHERE user_id = ? ORDER BY updated_at DESC"
  ).bind(userId).all<ConversationRow>()

  const result = []
  for (const c of convos.results || []) {
    const msgs = await env.high_eq_db.prepare(
      "SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at"
    ).bind(c.id).all<MessageRow>()
    result.push({ ...c, messages: msgs.results || [] })
  }

  return Response.json(result)
}

// DELETE /api/admin/users/:id
export async function deleteUser(request: Request, env: Env, id: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  await env.high_eq_db.prepare("DELETE FROM users WHERE id = ?").bind(id).run()
  return Response.json({ success: true })
}
