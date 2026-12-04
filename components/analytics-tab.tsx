"use client"

import type { HistoryEntry } from "@/lib/types"

// Example counts shown until the user has run real analyses.
const SAMPLE: Record<string, number> = {
  "High Background": 14,
  "Weak Signal": 11,
  "Nonspecific Bands": 8,
  "Poor Transfer": 6,
  "Signal Saturation": 4,
  "Loading Control Issue": 3,
}

export function AnalyticsTab({ history, onClear }: { history: HistoryEntry[]; onClear: () => void }) {
  const isSample = history.length === 0
  const counts: Record<string, number> = isSample
    ? SAMPLE
    : history.reduce<Record<string, number>>((acc, h) => {
        // A blot with several issues ("A + B") counts toward each one.
        for (const c of h.category.split(" + ")) acc[c] = (acc[c] || 0) + 1
        return acc
      }, {})

  const rows = Object.entries(counts).sort((a, b) => b[1] - a[1])
  const total = rows.reduce((s, [, n]) => s + n, 0)
  const max = rows[0]?.[1] || 1
  const top = rows[0]?.[0] || "—"

  return (
    <div className="space-y-6">
      {isSample && (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          Sample data. Your own analyses (saved in this browser) will replace it.
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-4">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Total Troubleshooted Protocols</div>
          <div className="mt-1 text-3xl font-semibold tabular-nums text-slate-900">{total}</div>
        </div>
        <div className="rounded-lg border border-slate-200 p-4">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Top Failure Mode</div>
          <div className="mt-1 text-xl font-semibold text-indigo-700">{top}</div>
          <div className="text-xs text-slate-500">{Math.round(((rows[0]?.[1] || 0) / total) * 100)}% of cases</div>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-800">Common Failure Categories</h3>
        <div className="space-y-2.5">
          {rows.map(([label, n]) => (
            <div key={label} className="grid grid-cols-[10rem_1fr_2rem] items-center gap-3 text-sm">
              <span className="truncate text-slate-700">{label}</span>
              <div className="h-5 rounded bg-slate-100">
                <div className="h-full rounded bg-indigo-500" style={{ width: `${(n / max) * 100}%` }} />
              </div>
              <span className="text-right tabular-nums text-slate-600">{n}</span>
            </div>
          ))}
        </div>
      </div>

      {!isSample && (
        <button onClick={onClear} className="text-xs text-slate-500 hover:text-red-600 hover:underline">
          Clear history
        </button>
      )}
    </div>
  )
}
