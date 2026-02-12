import type { Env, CaseRow } from "../types"
import { requireAdmin } from "../auth"

// GET /api/cases - Public: list published cases
export async function getCases(env: Env): Promise<Response> {
  const res = await env.high_eq_db.prepare(
    "SELECT * FROM cases WHERE published = 1 ORDER BY sort_order"
  ).all<CaseRow>()

  return Response.json(res.results || [])
}

// GET /api/admin/cases - Admin: list all cases
export async function getAdminCases(request: Request, env: Env): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const res = await env.high_eq_db.prepare("SELECT * FROM cases ORDER BY sort_order, id DESC").all<CaseRow>()
  return Response.json(res.results || [])
}

// POST /api/admin/cases
export async function createCase(request: Request, env: Env): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const body = await request.json<{ scene: string; tag: string; user_msg: string; bad_reply?: string; ai_reply: string; sort_order?: number }>()

  const res = await env.high_eq_db.prepare(
    "INSERT INTO cases (scene, tag, user_msg, bad_reply, ai_reply, sort_order) VALUES (?, ?, ?, ?, ?, ?)"
  ).bind(body.scene, body.tag, body.user_msg, body.bad_reply || "", body.ai_reply, body.sort_order || 0).run()

  return Response.json({ id: res.meta.last_row_id }, { status: 201 })
}

// PUT /api/admin/cases/:id
export async function updateCase(request: Request, env: Env, id: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const body = await request.json<{ scene?: string; tag?: string; user_msg?: string; bad_reply?: string; ai_reply?: string; published?: boolean; sort_order?: number }>()

  await env.high_eq_db.prepare(
    `UPDATE cases SET 
      scene = COALESCE(?, scene), tag = COALESCE(?, tag),
      user_msg = COALESCE(?, user_msg), bad_reply = COALESCE(?, bad_reply),
      ai_reply = COALESCE(?, ai_reply), published = COALESCE(?, published),
      sort_order = COALESCE(?, sort_order), updated_at = datetime('now')
    WHERE id = ?`
  ).bind(
    body.scene ?? null, body.tag ?? null, body.user_msg ?? null, body.bad_reply ?? null,
    body.ai_reply ?? null, body.published !== undefined ? (body.published ? 1 : 0) : null,
    body.sort_order ?? null, id
  ).run()

  return Response.json({ success: true })
}

// DELETE /api/admin/cases/:id
export async function deleteCase(request: Request, env: Env, id: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  await env.high_eq_db.prepare("DELETE FROM cases WHERE id = ?").bind(id).run()
  return Response.json({ success: true })
}
