import type { Env, SceneRow, SceneTagRow } from "../types"
import { requireAdmin } from "../auth"

// GET /api/scenes - Public: list enabled scenes with tags
export async function getScenes(env: Env): Promise<Response> {
  const scenes = await env.high_eq_db.prepare(
    "SELECT * FROM scenes WHERE enabled = 1 ORDER BY sort_order"
  ).all<SceneRow>()

  const tags = await env.high_eq_db.prepare(
    "SELECT * FROM scene_tags ORDER BY sort_order"
  ).all<SceneTagRow>()

  const result = (scenes.results || []).map((s) => ({
    ...s,
    tags: (tags.results || []).filter((t) => t.scene_id === s.id).map((t) => t.label),
  }))

  return Response.json(result)
}

// GET /api/admin/scenes - Admin: list all scenes
export async function getAdminScenes(request: Request, env: Env): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const scenes = await env.high_eq_db.prepare("SELECT * FROM scenes ORDER BY sort_order").all<SceneRow>()
  const tags = await env.high_eq_db.prepare("SELECT * FROM scene_tags ORDER BY sort_order").all<SceneTagRow>()

  const result = (scenes.results || []).map((s) => ({
    ...s,
    tags: (tags.results || []).filter((t) => t.scene_id === s.id).map((t) => t.label),
  }))

  return Response.json(result)
}

// POST /api/admin/scenes - Admin: create scene
export async function createScene(request: Request, env: Env): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const body = await request.json<{ value: string; name: string; description?: string; icon?: string; tags?: string[]; sort_order?: number }>()

  const res = await env.high_eq_db.prepare(
    "INSERT INTO scenes (value, name, description, icon, sort_order) VALUES (?, ?, ?, ?, ?)"
  ).bind(body.value, body.name, body.description || "", body.icon || "", body.sort_order || 0).run()

  const sceneId = res.meta.last_row_id

  if (body.tags?.length) {
    const stmt = env.high_eq_db.prepare("INSERT INTO scene_tags (scene_id, label, sort_order) VALUES (?, ?, ?)")
    await env.high_eq_db.batch(body.tags.map((t, i) => stmt.bind(sceneId, t, i + 1)))
  }

  return Response.json({ id: sceneId }, { status: 201 })
}

// PUT /api/admin/scenes/:id - Admin: update scene
export async function updateScene(request: Request, env: Env, id: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  const body = await request.json<{ value?: string; name?: string; description?: string; icon?: string; enabled?: boolean; tags?: string[]; sort_order?: number }>()

  await env.high_eq_db.prepare(
    `UPDATE scenes SET 
      value = COALESCE(?, value), name = COALESCE(?, name), 
      description = COALESCE(?, description), icon = COALESCE(?, icon),
      enabled = COALESCE(?, enabled), sort_order = COALESCE(?, sort_order),
      updated_at = datetime('now')
    WHERE id = ?`
  ).bind(
    body.value ?? null, body.name ?? null, body.description ?? null, body.icon ?? null,
    body.enabled !== undefined ? (body.enabled ? 1 : 0) : null, body.sort_order ?? null, id
  ).run()

  if (body.tags !== undefined) {
    await env.high_eq_db.prepare("DELETE FROM scene_tags WHERE scene_id = ?").bind(id).run()
    if (body.tags.length) {
      const stmt = env.high_eq_db.prepare("INSERT INTO scene_tags (scene_id, label, sort_order) VALUES (?, ?, ?)")
      await env.high_eq_db.batch(body.tags.map((t, i) => stmt.bind(id, t, i + 1)))
    }
  }

  return Response.json({ success: true })
}

// DELETE /api/admin/scenes/:id - Admin: delete scene
export async function deleteScene(request: Request, env: Env, id: string): Promise<Response> {
  const authErr = await requireAdmin(request, env)
  if (authErr) return authErr

  await env.high_eq_db.prepare("DELETE FROM scenes WHERE id = ?").bind(id).run()
  return Response.json({ success: true })
}
