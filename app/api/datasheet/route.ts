import { NextResponse } from "next/server"
import type { DatasheetInfo } from "@/lib/protocol-check"

// Looks up an antibody's recommended Western blot dilution on the vendor's site.
// Only these hosts are ever contacted (the user can't make the server fetch
// arbitrary URLs).
export const runtime = "nodejs"
export const maxDuration = 20

type Vendor = { name: string; hosts: string[]; fromCatalog?: (cat: string) => string }

const VENDORS: Vendor[] = [
  {
    name: "CST",
    hosts: ["www.cellsignal.com", "cellsignal.com"],
    fromCatalog: (c) => `https://www.cellsignal.com/products/${encodeURIComponent(c)}`,
  },
  {
    name: "Thermo Fisher",
    hosts: ["www.thermofisher.com", "thermofisher.com"],
    fromCatalog: (c) => `https://www.thermofisher.com/antibody/product/${encodeURIComponent(c)}`,
  },
  { name: "Proteintech", hosts: ["www.ptglab.com", "ptglab.com"] },
]

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
const cache = new Map<string, { at: number; data: DatasheetInfo }>()
const TTL_MS = 24 * 60 * 60 * 1000
const MAX_CACHE = 500
const MAX_REDIRECTS = 3

/** Fetch a vendor page, checking every redirect hop *before* following it. */
async function fetchVendorPage(url: string, vendor: Vendor): Promise<Response | { error: string }> {
  const deadline = AbortSignal.timeout(15000)
  let current = url
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const res = await fetch(current, {
      headers: { "User-Agent": UA, Accept: "text/html" },
      redirect: "manual",
      signal: deadline,
    })
    if (res.status < 300 || res.status >= 400) return res
    const location = res.headers.get("location")
    if (!location) return res
    const next = new URL(location, current)
    if (next.protocol !== "https:" || !vendor.hosts.includes(next.hostname.toLowerCase()))
      return { error: "The vendor page redirected somewhere unexpected." }
    current = next.toString()
  }
  return { error: "The vendor page redirected too many times." }
}

function pageText(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&ndash;|&#8211;/g, "–")
    .replace(/\s+/g, " ")
}

const num = (s: string) => Number(s.replace(/[,\s]/g, ""))

/** Find the WB dilution right after a "Western blot(ting)" / "WB" label. */
export function extractWbDilution(text: string): { low: number; high: number } | null {
  const re =
    /(?:Western\s+Blot(?:ting)?(?:\s*\(WB\))?|\bWB\b)\s*:?\s*(?:WB\s*:\s*)?1\s*:\s*([\d,]{2,9})(?:\s*(?:-|–|to)\s*1\s*:\s*([\d,]{2,9}))?/gi
  for (const m of text.matchAll(re)) {
    const a = num(m[1])
    const b = m[2] ? num(m[2]) : a
    if (a >= 10 && b >= a) return { low: a, high: b }
  }
  return null
}

function resolve(input: string): { vendor: Vendor; url: string } | { error: string } {
  const q = input.trim()
  if (/^https?:\/\//i.test(q)) {
    let u: URL
    try {
      u = new URL(q)
    } catch {
      return { error: "That link doesn't look valid." }
    }
    const vendor = VENDORS.find((v) => v.hosts.includes(u.hostname.toLowerCase()))
    if (!vendor || u.protocol !== "https:")
      return { error: "Automatic lookup supports CST, Thermo Fisher and Proteintech links. For other vendors, enter the datasheet dilution manually." }
    return { vendor, url: u.toString() }
  }
  // Catalog number only: CST numbers are digits (e.g. 13901); Thermo look like MA5-15739 / PA1-984B.
  if (/^\d{3,6}$/.test(q)) return { vendor: VENDORS[0], url: VENDORS[0].fromCatalog!(q) }
  if (/^[A-Z]{1,4}\d?-\d{2,6}[A-Z0-9-]*$/i.test(q) && !/-(AP|Ig|PBS)$/i.test(q))
    return { vendor: VENDORS[1], url: VENDORS[1].fromCatalog!(q.toUpperCase()) }
  if (/-(AP|Ig|PBS)$/i.test(q))
    return { error: "For Proteintech, paste the product page link (their catalog numbers can't be looked up directly)." }
  return { error: "Enter a CST or Thermo Fisher catalog number, or paste a CST / Thermo Fisher / Proteintech product link." }
}

export async function POST(req: Request) {
  try {
    const { query } = await req.json()
    if (!query || typeof query !== "string" || query.length > 500)
      return NextResponse.json({ error: "Enter a catalog number or product link." }, { status: 400 })

    const r = resolve(query)
    if ("error" in r) return NextResponse.json({ error: r.error }, { status: 400 })

    const hit = cache.get(r.url)
    if (hit && Date.now() - hit.at < TTL_MS) return NextResponse.json(hit.data)

    // Redirects must stay on the vendor's own site (checked hop by hop).
    const res = await fetchVendorPage(r.url, r.vendor)
    if ("error" in res) return NextResponse.json({ error: res.error }, { status: 502 })
    if (res.status === 404)
      return NextResponse.json({ error: `${r.vendor.name} has no product page for that catalog number.` }, { status: 404 })
    if (!res.ok)
      return NextResponse.json(
        { error: `${r.vendor.name}'s site didn't respond (HTTP ${res.status}). Enter the datasheet dilution manually.`, url: r.url },
        { status: 502 },
      )

    const html = await res.text()
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, " ").replace(/\s*\|.*$/, "").trim()
    const wb = extractWbDilution(pageText(html))
    if (!wb)
      return NextResponse.json(
        { error: `Couldn't find a Western blot dilution on that ${r.vendor.name} page. Check the datasheet and enter it manually.`, url: res.url },
        { status: 422 },
      )

    const host = title?.match(/\b(rabbit|mouse|rat|goat|sheep|chicken|donkey|llama)\b/i)?.[1]?.toLowerCase()
    const data: DatasheetInfo = { vendor: r.vendor.name, product: title, url: res.url, low: wb.low, high: wb.high, host }
    if (cache.size >= MAX_CACHE) cache.delete(cache.keys().next().value!) // drop the oldest
    cache.set(r.url, { at: Date.now(), data })
    return NextResponse.json(data)
  } catch (error) {
    console.error("Datasheet lookup error:", error)
    return NextResponse.json({ error: "Lookup failed. Enter the datasheet dilution manually." }, { status: 500 })
  }
}
