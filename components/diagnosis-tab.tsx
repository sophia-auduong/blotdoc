"use client"

import { useEffect, useState } from "react"
import { AlertTriangle, BookOpen, Check, ChevronDown, Eye, ListChecks, Search } from "lucide-react"
import type { Analysis, Likelihood, RiskLevel } from "@/lib/types"
import { parseProtocol } from "@/lib/protocol-check"
import { ProtocolCheckCard } from "./protocol-check-card"
import { LoadingCard } from "./loading-card"

const LIKELIHOOD_STYLE: Record<Likelihood, string> = {
  High: "bg-red-50 text-red-700 ring-red-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  Low: "bg-slate-100 text-slate-600 ring-slate-200",
}

const RISK_STYLE: Record<RiskLevel, string> = {
  High: "bg-red-50 text-red-700 ring-red-200",
  Moderate: "bg-amber-50 text-amber-700 ring-amber-200",
  Low: "bg-emerald-50 text-emerald-700 ring-emerald-200",
}

function SectionTitle({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
      <span className="text-indigo-600">{icon}</span>
      {children}
    </h3>
  )
}

export function DiagnosisTab({ analysis, submitted }: { analysis: Analysis; submitted: { protocol: string; context: string } }) {
  // The loading follow-up appears only when the AI or the coded load check suspects a problem.
  const loadUg = parseProtocol(submitted.protocol, submitted.context).loadUg
  const loadConcern =
    analysis.loading_concern && analysis.loading_concern !== "none"
      ? analysis.loading_concern
      : loadUg !== undefined && loadUg < 20
        ? "too_little"
        : loadUg !== undefined && loadUg > 50
          ? "too_much"
          : null
  const [checked, setChecked] = useState<Set<string>>(new Set())
  useEffect(() => setChecked(new Set()), [analysis])

  const pct = Math.round(analysis.confidence * 100)
  const review = analysis.mode === "review"
  const L = review
    ? { summary: "Protocol Assessment", causes: "Vulnerabilities", checklist: "Recommended Improvements", rating: "severity", noun: "review" }
    : { summary: "Visual Diagnosis", causes: "Likely Root Causes", checklist: "Immediate Troubleshooting Checklist", rating: "", noun: "diagnosis" }
  const toggle = (id: string) =>
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        {review && analysis.risk_level && (
          <span className={`rounded-full px-3 py-1 text-sm font-semibold ring-1 ${RISK_STYLE[analysis.risk_level]}`}>
            {analysis.risk_level} risk
          </span>
        )}
        {(analysis.issues?.length ? analysis.issues : [analysis.failure_category]).map((issue) => (
          <span key={issue} className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-semibold text-white">
            {issue}
          </span>
        ))}
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-indigo-500" style={{ width: `${pct}%` }} />
          </div>
          <span className="font-medium tabular-nums">{pct}% confidence</span>
        </div>
      </div>

      {analysis.assumptions && analysis.assumptions.length > 0 && (
        <details className="group rounded-lg border border-slate-200 bg-white text-xs text-slate-700">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 px-3 py-2 marker:hidden [&::-webkit-details-marker]:hidden">
            <AlertTriangle className="size-3.5 text-amber-600" />
            <span className="whitespace-nowrap font-semibold text-slate-800">
              {analysis.assumptions.length === 1 ? "1 thing" : `${analysis.assumptions.length} things`} the AI had to guess
            </span>
            <span className="hidden text-slate-500 sm:inline">· check them to make this {L.noun} more accurate</span>
            <span className="ml-auto text-indigo-700 group-open:hidden">Show</span>
            <span className="ml-auto hidden text-indigo-700 group-open:inline">Hide</span>
          </summary>
          <div className="border-t border-slate-100 px-3 py-2">
            <ul className="list-disc space-y-0.5 pl-5">
              {analysis.assumptions.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
            <p className="mt-1.5 text-slate-500">
              If any guess is wrong, the advice built on it may be too. Add the missing detail in Quick context or
              Protocol and re-run for a {L.noun} based on your facts, not guesses.
            </p>
          </div>
        </details>
      )}

      <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
        <SectionTitle icon={<Eye className="size-4" />}>{L.summary}</SectionTitle>
        <p className="mb-4 text-sm leading-relaxed text-slate-700">{analysis.visual_diagnosis.summary}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {analysis.visual_diagnosis.observations.map((o, i) => (
            <div key={i} className="rounded-md border border-slate-200 bg-white p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{o.label}</div>
              <div className="mt-0.5 text-sm text-slate-800">{o.value}</div>
            </div>
          ))}
        </div>
      </div>

      <ProtocolCheckCard protocol={submitted.protocol} context={submitted.context} initialChecks={analysis.checks ?? []} />

      {loadConcern && (
        <LoadingCard concern={loadConcern} suggestedUg={analysis.suggested_load_ug} currentUg={loadUg} />
      )}

      <div>
        <SectionTitle icon={<Search className="size-4" />}>{L.causes}</SectionTitle>
        <ul className="space-y-2">
          {analysis.root_causes.map((c, i) => (
            <li key={i} className="flex items-start gap-3 rounded-md border border-slate-200 p-3">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-indigo-500" />
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-800">
                  {c.title}
                  {(analysis.issues?.length ?? 0) > 1 && c.issue && (
                    <span className="ml-2 rounded bg-indigo-50 px-1.5 py-0.5 text-[11px] font-medium text-indigo-700">{c.issue}</span>
                  )}
                </div>
                <div className="text-sm text-slate-600">{c.detail}</div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${LIKELIHOOD_STYLE[c.likelihood]}`}
              >
                {c.likelihood}
                {L.rating && ` ${L.rating}`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <details open className="group">
        <summary className="mb-3 flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-slate-800 [&::-webkit-details-marker]:hidden">
          <span className="text-indigo-600">
            <ListChecks className="size-4" />
          </span>
          {L.checklist}
          <span className="ml-auto text-xs font-normal text-slate-500">
            {checked.size}/{analysis.checklist.length} done
          </span>
          <ChevronDown className="size-4 text-slate-400 transition group-open:rotate-180" aria-hidden />
        </summary>
        <ul className="space-y-2">
          {analysis.checklist.map((item) => {
            const done = checked.has(item.id)
            return (
              <li key={item.id}>
                <button
                  onClick={() => toggle(item.id)}
                  className={`flex w-full items-start gap-3 rounded-md border p-3 text-left transition ${
                    done ? "border-emerald-200 bg-emerald-50/50" : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border ${
                      done ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 bg-white"
                    }`}
                  >
                    {done && <Check className="size-3.5" />}
                  </span>
                  <span>
                    <span className={`block text-sm ${done ? "text-slate-500 line-through" : "text-slate-800"}`}>
                      {item.text}
                    </span>
                    <span className="block text-xs text-slate-500">{item.hint}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </details>

      {analysis.citation && (
        <div className="flex items-center gap-2 border-t border-slate-200 pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
            <BookOpen className="size-3.5" />
            Source: {analysis.citation}
          </span>
        </div>
      )}
    </div>
  )
}
