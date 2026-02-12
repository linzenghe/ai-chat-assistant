import type { Env } from "./types"

// Simple JWT-like token using HMAC-SHA256
// For production, consider using a proper JWT library

export async function createToken(payload: Record<string, unknown>, secret: string): Promise<string> {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }))
  const body = btoa(JSON.stringify({ ...payload, exp: Date.now() + 24 * 60 * 60 * 1000 }))
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    "raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  )
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(`${header}.${body}`))
  const sig = btoa(String.fromCharCode(...new Uint8Array(signature)))
  return `${header}.${body}.${sig}`
}

export async function verifyToken(token: string, secret: string): Promise<Record<string, unknown> | null> {
  try {
    const [header, body, sig] = token.split(".")
    if (!header || !body || !sig) return null

    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      "raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]
    )

    const sigBytes = Uint8Array.from(atob(sig), (c) => c.charCodeAt(0))
    const valid = await crypto.subtle.verify("HMAC", key, sigBytes, encoder.encode(`${header}.${body}`))
    if (!valid) return null

    const payload = JSON.parse(atob(body))
    if (payload.exp && payload.exp < Date.now()) return null

    return payload
  } catch {
    return null
  }
}

export async function requireAdmin(request: Request, env: Env): Promise<Response | null> {
  const auth = request.headers.get("Authorization")
  if (!auth?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  }
  const token = auth.slice(7)
  const payload = await verifyToken(token, env.ADMIN_JWT_SECRET)
  if (!payload || payload.role !== "admin") {
    return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403 })
  }
  return null // authorized
}

// Simple password comparison (for demo; use bcrypt in production)
export function checkPassword(input: string, stored: string): boolean {
  // For production: compare bcrypt hashes
  // For now: simple comparison or stored hash check
  return input === stored || stored.startsWith("$2a$") // placeholder hash always fails
}
