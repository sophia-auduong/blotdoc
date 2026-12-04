"use client"

import { useEffect, useMemo, useState } from "react"
import { AlertTriangle, CheckCircle2, ExternalLink, HelpCircle, Loader2, ShieldCheck, XCircle } from "lucide-react"
import { parseProtocol, runChecks, type CheckItem, type CheckStatus, type DatasheetInfo } from "@/lib/protocol-check"

const STATUS: Record<CheckStatus, { icon: React.ReactNode; cls: string }> = {
  ok: { icon: <CheckCircle2 className="size-4 text-emerald-600" />, cls: "border-emerald-200 bg-emerald-50/40" },
  warn: { icon: <AlertTriangle className="size-4 text-amber-600" />, cls: "border-amber-200 bg-amber-50/50" },
  error: { icon: <XCircle className="size-4 text-red-600" />, cls: "border-red-200 bg-red-50/50" },
  unknown: { icon: <HelpCircle className="size-4 text-slate-400" />, cls: "border-slate-200 bg-slate-50" },
}
const ORDER: Record<CheckStatus, number> = { error: 0, warn: 1, unknown: 2, ok: 3 }

interface Props {
  protocol: string
  context: string
  initialChecks: CheckItem[]
}

export function ProtocolCheckCard({ protocol, context, initialChecks }: Props) {
  const parsed = useMemo(() => parseProtocol(protocol, context), [protocol, context])
  const [datasheet, setDatasheet] = useState<DatasheetInfo | null>(null)
  const [query, setQuery] = useState("")
  const [manualLow, setManualLow] = useState("")
  const [manualHigh, setManualHigh] = useState("")
  const [looking, setLooking] = useState(false)
  const [lookupError, setLookupError] = useState<{ msg: string; url?: string } | null>(null)

  // New analysis -> reset the datasheet.
  useEffect(() => {
    setDatasheet(null)
    setQuery("")
    setManualLow("")
    setManualHigh("")
    setLookupError(null)
  }, [initialChecks])

  const checks = useMemo(
    () => [...(datasheet ? runChecks(parsed, datasheet) : initialChecks)].sort((a, b) => ORDER[a.status] - ORDER[b.status]),
    [parsed, datasheet, initialChecks],
  )
  const hasPrimary = parsed.primaries.some((a) => a.dilution)

  async function lookup() {
    setLooking(true)
    setLookupError(null)
    try {
      const res = await fetch("/api/datasheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      })
      const data = await res.json()
      if (!res.ok) throw Object.assign(new Error(data.error), { url: data.url })
      setDatasheet(data)
    } catch (e: any) {
      setLookupError({ msg: e?.message || "Lookup failed.", url: e?.url })
    } finally {
      setLooking(false)
    }
  }

  function applyManual() {
    const low = Number(manualLow.replace(/[,\s]/g, ""))
    const high = Number((manualHigh || manualLow).replace(/[,\s]/g, ""))
    if (!(low > 0) || !(high >= low)) return setLookupError({ msg: "Enter the datasheet dilution, e.g. 1000 for 1:1,000." })
    setLookupError(null)
    setDatasheet({ vendor: "Entered", product: "your datasheet", low, high })
  }

  if (!protocol.trim()) return null
  if (!checks.length && !hasPrimary)
    return (
      <div className="rounded-lg border border-slate-200 p-4 text-xs text-slate-500">
        <span className="font-semibold text-slate-700">Protocol Check:</span> no checkable values found (load, dilutions,
        antibody species, membrane). Include them in the protocol to have them verified.
      </div>
    )

  const issues = checks.filter((c) => c.status === "error" || c.status === "warn").length

  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
        <ShieldCheck className="size-4 text-indigo-600" />
        Protocol Check
        <span className={`ml-auto rounded-full px-2 py-0.5 text-xs font-medium ${issues ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>
          {issues ? `${issues} to review` : "No issues found"}
        </span>
      </h3>
      <p className="mb-3 text-xs text-slate-500">Exact checks computed from the numbers in your protocol, not by the AI.</p>

      <ul className="space-y-2">
        {checks.map((c) => (
          <li key={c.id} className={`flex gap-2.5 rounded-md border p-2.5 ${STATUS[c.status].cls}`}>
            <span className="mt-0.5 shrink-0">{STATUS[c.status].icon}</span>
            <div className="text-sm">
              <span className="font-medium text-slate-800">{c.label}: </span>
              <span className="text-slate-700">{c.message}</span>
              {c.source && <span className="ml-1 text-xs text-slate-500">({c.source})</span>}
            </div>
          </li>
        ))}
      </ul>

      {hasPrimary && (
        <div className="mt-4 space-y-2 rounded-md bg-slate-50 p-3">
          <div className="text-xs font-semibold text-slate-700">Check the primary against its datasheet</div>
          {datasheet ? (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
              <span>
                {datasheet.vendor === "Entered" ? "Using your datasheet value" : `Found on ${datasheet.vendor}: ${datasheet.product}`}:{" "}
                <b>
                  1:{datasheet.low.toLocaleString()}
                  {datasheet.high !== datasheet.low && `–1:${datasheet.high.toLocaleString()}`}
                </b>{" "}
                for WB
              </span>
              {datasheet.url && (
                <a href={datasheet.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-indigo-600 hover:underline">
                  datasheet <ExternalLink className="size-3" />
                </a>
              )}
              <button onClick={() => setDatasheet(null)} className="text-slate-500 hover:underline">
                change
              </button>
            </div>
          ) : (
            <>
              <div className="flex gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && query.trim() && lookup()}
                  placeholder="CST or Thermo catalog # (e.g. 13901, MA5-15739) or CST / Thermo / Proteintech link"
                  className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                />
                <button
                  onClick={lookup}
                  disabled={!query.trim() || looking}
                  className="flex items-center gap-1 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50"
                >
                  {looking && <Loader2 className="size-3 animate-spin" />} Look up
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                <span>Other vendor? Enter the datasheet's WB dilution: 1:</span>
                <input value={manualLow} onChange={(e) => setManualLow(e.target.value)} placeholder="1000"
                  className="w-20 rounded border border-slate-300 bg-white px-1.5 py-1" />
                <span>to 1:</span>
                <input value={manualHigh} onChange={(e) => setManualHigh(e.target.value)} placeholder="optional"
                  className="w-20 rounded border border-slate-300 bg-white px-1.5 py-1" />
                <button onClick={applyManual} disabled={!manualLow} className="rounded border border-slate-300 bg-white px-2 py-1 font-medium hover:bg-slate-100 disabled:opacity-50">
                  Check
                </button>
              </div>
            </>
          )}
          {lookupError && (
            <p className="text-xs text-red-700">
              {lookupError.msg}{" "}
              {lookupError.url && (
                <a href={lookupError.url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                  Open the page
                </a>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
