import type { Env } from "./types"
import { corsHeaders, handleOptions } from "./cors"
import { createToken, checkPassword } from "./auth"
import { getScenes, getAdminScenes, createScene, updateScene, deleteScene } from "./routes/scenes"
import { getPrompts, matchPrompt, createPrompt, updatePrompt, deletePrompt } from "./routes/prompts"
import { upsertUser, getUsers, getUserConversations, deleteUser } from "./routes/users"
import { getConversations, createConversation, updateConversation, deleteConversation, getMessages, createMessage } from "./routes/conversations"
import { getCases, getAdminCases, createCase, updateCase, deleteCase } from "./routes/cases"
import { getTones } from "./routes/tones"

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const path = url.pathname
    const method = request.method
    const origin = env.CORS_ORIGIN || "*"

    // Handle CORS preflight
    if (method === "OPTIONS") return handleOptions(origin)

    try {
      const response = await route(request, env, method, path, url)
      // Attach CORS headers to every response
      const headers = corsHeaders(origin)
      for (const [k, v] of Object.entries(headers)) {
        response.headers.set(k, v)
      }
      return response
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Internal Server Error"
      return new Response(JSON.stringify({ error: message }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
      })
    }
  },
}

async function route(request: Request, env: Env, method: string, path: string, url: URL): Promise<Response> {
  // ---- Health Check ----
  if (path === "/api/health" && method === "GET") {
    try {
      const res = await env.high_eq_db.prepare("SELECT COUNT(*) as count FROM scenes").first<{ count: number }>()
      return Response.json({
        status: "ok",
        database: "connected",
        scenes_count: res?.count ?? 0,
        timestamp: new Date().toISOString(),
      })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Unknown error"
      return Response.json({ status: "error", database: "disconnected", error: msg }, { status: 500 })
    }
  }

  // ---- Auth ----
  if (path === "/api/admin/login" && method === "POST") {
    const body = await request.json<{ username: string; password: string }>()
    const user = await env.high_eq_db.prepare(
      "SELECT * FROM admin_users WHERE username = ?"
    ).bind(body.username).first<{ id: number; username: string; password: string }>()

    if (!user || !checkPassword(body.password, user.password)) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = await createToken({ sub: user.id, role: "admin", username: user.username }, env.ADMIN_JWT_SECRET)
    return Response.json({ token, username: user.username })
  }

  // ---- Public Routes ----
  if (path === "/api/scenes" && method === "GET") return getScenes(env)
  if (path === "/api/tones" && method === "GET") return getTones(env)
  if (path === "/api/cases" && method === "GET") return getCases(env)

  if (path === "/api/prompts/match" && method === "GET") {
    const scene = url.searchParams.get("scene") || ""
    const tone = url.searchParams.get("tone") || ""
    return matchPrompt(env, scene, tone)
  }

  if (path === "/api/users" && method === "POST") return upsertUser(request, env)

  if (path === "/api/conversations" && method === "GET") {
    const userId = url.searchParams.get("user_id") || ""
    return getConversations(env, userId)
  }
  if (path === "/api/conversations" && method === "POST") return createConversation(request, env)

  // /api/conversations/:id
  const convoMatch = path.match(/^\/api\/conversations\/([^/]+)$/)
  if (convoMatch) {
    if (method === "PUT") return updateConversation(request, env, convoMatch[1])
    if (method === "DELETE") return deleteConversation(env, convoMatch[1])
  }

  // /api/conversations/:id/messages
  const msgMatch = path.match(/^\/api\/conversations\/([^/]+)\/messages$/)
  if (msgMatch) {
    if (method === "GET") return getMessages(env, msgMatch[1])
    if (method === "POST") return createMessage(request, env, msgMatch[1])
  }

  // ---- Admin Routes ----
  if (path === "/api/admin/scenes" && method === "GET") return getAdminScenes(request, env)
  if (path === "/api/admin/scenes" && method === "POST") return createScene(request, env)

  const adminSceneMatch = path.match(/^\/api\/admin\/scenes\/(\d+)$/)
  if (adminSceneMatch) {
    if (method === "PUT") return updateScene(request, env, adminSceneMatch[1])
    if (method === "DELETE") return deleteScene(request, env, adminSceneMatch[1])
  }

  if (path === "/api/admin/prompts" && method === "GET") return getPrompts(request, env)
  if (path === "/api/admin/prompts" && method === "POST") return createPrompt(request, env)

  const adminPromptMatch = path.match(/^\/api\/admin\/prompts\/(\d+)$/)
  if (adminPromptMatch) {
    if (method === "PUT") return updatePrompt(request, env, adminPromptMatch[1])
    if (method === "DELETE") return deletePrompt(request, env, adminPromptMatch[1])
  }

  if (path === "/api/admin/users" && method === "GET") return getUsers(request, env)

  // Admin conversations list
  if (path === "/api/admin/conversations" && method === "GET") {
    const { requireAdmin } = await import("./auth")
    const authErr = await requireAdmin(request, env)
    if (authErr) return authErr
    const userId = url.searchParams.get("user_id")
    let res
    if (userId) {
      res = await env.high_eq_db.prepare(
        "SELECT c.*, u.name as user_name FROM conversations c LEFT JOIN users u ON c.user_id = u.id WHERE c.user_id = ? ORDER BY c.updated_at DESC"
      ).bind(userId).all()
    } else {
      res = await env.high_eq_db.prepare(
        "SELECT c.*, u.name as user_name FROM conversations c LEFT JOIN users u ON c.user_id = u.id ORDER BY c.updated_at DESC LIMIT 100"
      ).all()
    }
    return Response.json(res.results || [])
  }

  const adminUserConvoMatch = path.match(/^\/api\/admin\/users\/([^/]+)\/conversations$/)
  if (adminUserConvoMatch && method === "GET") return getUserConversations(request, env, adminUserConvoMatch[1])

  const adminUserMatch = path.match(/^\/api\/admin\/users\/([^/]+)$/)
  if (adminUserMatch && method === "DELETE") return deleteUser(request, env, adminUserMatch[1])

  if (path === "/api/admin/cases" && method === "GET") return getAdminCases(request, env)
  if (path === "/api/admin/cases" && method === "POST") return createCase(request, env)

  const adminCaseMatch = path.match(/^\/api\/admin\/cases\/(\d+)$/)
  if (adminCaseMatch) {
    if (method === "PUT") return updateCase(request, env, adminCaseMatch[1])
    if (method === "DELETE") return deleteCase(request, env, adminCaseMatch[1])
  }

  // ---- 404 ----
  return Response.json({ error: "Not Found" }, { status: 404 })
}
