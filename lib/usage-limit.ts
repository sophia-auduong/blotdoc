// Per-visitor daily limit, so one visitor can't use up the free AI tier's
// shared daily allowance (~30 analyses for everyone combined).
//
// Best effort: counts live in server memory, so they reset when the server
// restarts and aren't shared between server instances. Visitor addresses are
// kept only in memory, never logged or stored.
//
// VISITOR_DAILY_LIMIT sets analyses per visitor per 24 h (default 5 when
// deployed). Set it to 0 to turn the limit off. In local development
// (`npm run dev`) the limit is off unless VISITOR_DAILY_LIMIT is set.

const WINDOW_MS = 24 * 60 * 60 * 1000
const uses = new Map<string, number[]>()

function limit(): number {
  const raw = process.env.VISITOR_DAILY_LIMIT
  if (raw !== undefined && raw !== "") return Math.max(0, Math.floor(Number(raw)) || 0)
  return process.env.NODE_ENV === "production" ? 5 : 0
}

export function visitorId(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return fwd || req.headers.get("x-real-ip") || "local"
}

function recent(id: string, now: number): number[] {
  const list = (uses.get(id) || []).filter((t) => now - t < WINDOW_MS)
  if (list.length) uses.set(id, list)
  else uses.delete(id)
  return list
}

/** Returns an error message if this visitor has used their allowance, else null. */
export function checkVisitorLimit(id: string): string | null {
  const max = limit()
  if (!max) return null
  const now = Date.now()
  const list = recent(id, now)
  if (list.length < max) return null
  const hours = Math.max(1, Math.ceil((list[0] + WINDOW_MS - now) / 3_600_000))
  return `You've used your ${max} free analyses for today. This demo runs on a free AI tier shared by everyone, so each visitor gets ${max} per day. Try again in about ${hours} hour${hours === 1 ? "" : "s"}.`
}

/** Count one completed analysis for this visitor. */
export function recordVisitorUse(id: string): void {
  if (!limit()) return
  const now = Date.now()
  const list = recent(id, now)
  list.push(now)
  uses.set(id, list)
  // Keep memory bounded on a long-running server.
  if (uses.size > 5000) for (const k of uses.keys()) { recent(k, now); if (uses.size <= 4000) break }
}
