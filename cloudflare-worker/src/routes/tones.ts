import type { Env, ToneRow } from "../types"

// GET /api/tones - Public: list enabled tones
export async function getTones(env: Env): Promise<Response> {
  const res = await env.high_eq_db.prepare(
    "SELECT * FROM tones WHERE enabled = 1 ORDER BY sort_order"
  ).all<ToneRow>()

  return Response.json(res.results || [])
}
