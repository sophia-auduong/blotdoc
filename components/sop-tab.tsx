"use client"

import { useState } from "react"
import { ArrowRight, Check, Copy, Lightbulb } from "lucide-react"
import type { SopChange } from "@/lib/types"

export function SopTab({ text, changes }: { text: string; changes?: SopChange[] }) {
  const [copied, setCopied] = useState(false)
  const hasChanges = !!changes && changes.length > 0
  const copyText = hasChanges ? changes.map((c, i) => `${i + 1}. ${c.revised}`).join("\n") : text

  async function copy() {
    await navigator.clipboard.writeText(copyText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Suggested protocol changes</h3>
          <p className="text-sm text-slate-500">Your step, the suggested step, and why. Verify against your antibody datasheet.</p>
        </div>
        <button
          onClick={copy}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700"
        >
          {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy new steps"}
        </button>
      </div>

      {hasChanges ? (
        <ol className="space-y-3">
          {changes.map((c, i) => {
            const missing = /^not stated$/i.test(c.original.trim())
            return (
              <li key={i} className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="grid items-stretch md:grid-cols-[1fr_auto_1fr]">
                  <div className="bg-slate-50 p-4">
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      {i + 1}. Your step
                    </div>
                    <p className={`text-sm ${missing ? "italic text-slate-400" : "text-slate-600 line-through decoration-slate-300"}`}>
                      {missing ? "Not in your protocol" : c.original}
                    </p>
                  </div>
                  <div className="hidden items-center px-1 text-indigo-400 md:flex">
                    <ArrowRight className="size-4" />
                  </div>
                  <div className="bg-indigo-50/60 p-4">
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-600">Suggested</div>
                    <p className="text-sm font-medium text-slate-900">{c.revised}</p>
                  </div>
                </div>
                {c.why && (
                  <div className="flex items-start gap-2 border-t border-slate-100 px-4 py-2.5 text-sm text-slate-600">
                    <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-500" />
                    <span>
                      <span className="font-semibold text-slate-700">Why: </span>
                      {c.why}
                    </span>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      ) : (
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800">
          {text}
        </pre>
      )}
    </div>
  )
}
