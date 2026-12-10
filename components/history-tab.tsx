"use client"

import { ClipboardCheck, ImageOff, Trash2 } from "lucide-react"
import type { HistoryEntry } from "@/lib/types"

function when(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) +
    " · " +
    d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
}

export function HistoryTab({
  history,
  activeId,
  onOpen,
  onDelete,
  onClear,
}: {
  history: HistoryEntry[]
  activeId?: string
  onOpen: (h: HistoryEntry) => void
  onDelete: (h: HistoryEntry) => void
  onClear: () => void
}) {
  if (history.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-base font-semibold text-slate-800">No past blots yet</p>
        <p className="mt-1 text-sm text-slate-500">
          Each blot you analyze is saved here, in this browser only, with its photo and what went wrong.
        </p>
      </div>
    )
  }

  // One line of insight: the failure that keeps coming back.
  const counts = new Map<string, number>()
  for (const h of history)
    if (h.mode !== "review")
      for (const c of h.category.split(" + ")) if (c !== "No Major Issues") counts.set(c, (counts.get(c) || 0) + 1)
  const [topIssue, topCount] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] || []
  const blots = history.filter((h) => h.mode !== "review").length

  const newestFirst = [...history].reverse()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm text-slate-600">
          <span className="font-semibold text-slate-900">{history.length}</span> saved{" "}
          {history.length === 1 ? "result" : "results"}
          {topIssue && topCount! > 1 && (
            <>
              {" · "}
              <span className="font-semibold text-indigo-700">{topIssue}</span> came up in {topCount} of {blots} blots
            </>
          )}
        </p>
        <button onClick={onClear} className="text-xs text-slate-400 hover:text-red-600 hover:underline">
          Clear all
        </button>
      </div>

      <ul className="space-y-2.5">
        {newestFirst.map((h, i) => {
          const openable = !!h.analysis
          const active = h.id && h.id === activeId
          return (
            <li
              key={h.id || `${h.at}-${i}`}
              className={`group flex items-center gap-3 rounded-2xl border p-2.5 transition ${
                active ? "border-indigo-300 bg-indigo-50/50" : "border-slate-200 hover:border-indigo-200"
              }`}
            >
              <button
                disabled={!openable}
                onClick={() => onOpen(h)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left disabled:cursor-default"
              >
                <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                  {h.thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={h.thumb} alt="" className="size-full object-cover" />
                  ) : h.mode === "review" ? (
                    <ClipboardCheck className="size-5 text-indigo-400" />
                  ) : (
                    <ImageOff className="size-5 text-slate-300" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-1">
                    {h.category.split(" + ").map((c) => (
                      <span
                        key={c}
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          c === "No Major Issues"
                            ? "bg-emerald-50 text-emerald-700"
                            : h.mode === "review"
                              ? "bg-slate-100 text-slate-600"
                              : "bg-indigo-50 text-indigo-700"
                        }`}
                      >
                        {h.mode === "review" ? "Protocol review" : c}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-slate-800">
                    {h.headline || (h.mode === "review" ? h.category : "Saved before history kept details")}
                  </p>
                  <p className="text-xs text-slate-400">{when(h.at)}</p>
                </div>
              </button>
              {openable && (
                <span className="hidden text-xs font-semibold text-indigo-700 sm:inline">{active ? "Viewing" : "Open"}</span>
              )}
              <button
                onClick={() => onDelete(h)}
                aria-label="Delete this result"
                className="rounded-full p-1.5 text-slate-300 transition hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          )
        })}
      </ul>
      <p className="text-xs text-slate-400">Saved in this browser only. Clearing your browser data removes it.</p>
    </div>
  )
}
