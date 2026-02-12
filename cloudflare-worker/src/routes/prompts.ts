import type { Env, PromptRow } from "../types"
import { requireAdmin } from "../auth"

// GET /api/admin/prompts
export async function getPrompts(request: Request, env: Env): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const res = await env.high_eq_db.prepare("SELECT * FROM prompts ORDER BY id DESC").all<PromptRow>()
  return Response.json(res.results || [])
}

// GET /api/prompts/match?scene=couple&tone=warm - Public: find best matching prompt
export async function matchPrompt(env: Env, scene: string, tone: string): Promise<Response> {
  let prompt = await env.high_eq_db.prepare(
    `SELECT p.* FROM prompts p 
     JOIN scenes s ON p.scene_id = s.id 
     JOIN tones t ON p.tone_id = t.id 
     WHERE s.value = ? AND t.value = ? AND p.active = 1 
     LIMIT 1`
  ).bind(scene, tone).first<PromptRow>()

  if (!prompt) {
    prompt = await env.high_eq_db.prepare(
      `SELECT p.* FROM prompts p 
       JOIN scenes s ON p.scene_id = s.id 
       WHERE s.value = ? AND p.active = 1 
       LIMIT 1`
    ).bind(scene).first<PromptRow>()
  }

  return Response.json(prompt || null)
}

// POST /api/admin/prompts
export async function createPrompt(request: Request, env: Env): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const body = await request.json<{ name: string; scene_id?: number; tone_id?: number; content: string }>()
  const res = await env.high_eq_db.prepare(
    "INSERT INTO prompts (name, scene_id, tone_id, content) VALUES (?, ?, ?, ?)"
  ).bind(body.name, body.scene_id || null, body.tone_id || null, body.content).run()

  return Response.json({ id: res.meta.last_row_id }, { status: 201 })
}

// PUT /api/admin/prompts/:id
export async function updatePrompt(request: Request, env: Env, id: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const body = await request.json<{ name?: string; scene_id?: number; tone_id?: number; content?: string; active?: boolean }>()
  await env.high_eq_db.prepare(
    `UPDATE prompts SET 
      name = COALESCE(?, name), scene_id = COALESCE(?, scene_id), 
      tone_id = COALESCE(?, tone_id), content = COALESCE(?, content),
      active = COALESCE(?, active), updated_at = datetime('now')
    WHERE id = ?`
  ).bind(body.name ?? null, body.scene_id ?? null, body.tone_id ?? null, body.content ?? null, body.active !== undefined ? (body.active ? 1 : 0) : null, id).run()

  return Response.json({ success: true })
}

// DELETE /api/admin/prompts/:id
export async function deletePrompt(request: Request, env: Env, id: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  await env.high_eq_db.prepare("DELETE FROM prompts WHERE id = ?").bind(id).run()
  return Response.json({ success: true })
}
