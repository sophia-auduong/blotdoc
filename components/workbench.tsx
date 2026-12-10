"use client"

import { useEffect, useState } from "react"
import { FlaskConical, Stethoscope, FileText, BarChart3, ClipboardCheck, Loader2 } from "lucide-react"
import Link from "next/link"
import { InputPanel } from "./input-panel"
import { DiagnosisTab } from "./diagnosis-tab"
import { SopTab } from "./sop-tab"
import { AnalyticsTab } from "./analytics-tab"
import { compressImage } from "@/lib/image"
import { MOCK_ANALYSIS } from "@/lib/mock-data"
import type { Analysis, HistoryEntry, Mode, QuickContext } from "@/lib/types"

type Tab = "diagnosis" | "sop" | "analytics"
const HISTORY_KEY = "labbench-history"

export function Workbench() {
  const [mode, setMode] = useState<Mode>("troubleshoot")
  const [file, setFile] = useState<File | null>(null)
  const [protocol, setProtocol] = useState("")
  const [context, setContext] = useState<QuickContext>({ bandInfo: "", symptom: "", imageSource: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<Analysis>(MOCK_ANALYSIS)
  const [tab, setTab] = useState<Tab>("diagnosis")
  const [history, setHistory] = useState<HistoryEntry[]>([])
  // Inputs as they were when the current result was produced.
  const [submitted, setSubmitted] = useState({ protocol: "", context: "" })

  useEffect(() => {
    try {
      setHistory(JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"))
    } catch {}
  }, [])

  async function analyze() {
    setLoading(true)
    setError(null)
    try {
      let imageBase64: string | undefined
      let mimeType: string | undefined
      // Review mode never sends an image (the blot usually hasn't been run yet).
      if (file && mode === "troubleshoot") ({ base64: imageBase64, mimeType } = await compressImage(file))

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, protocol, ...context, imageBase64, mimeType }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Analysis failed")

      setAnalysis(data)
      setSubmitted({ protocol, context: context.bandInfo })
      setTab("diagnosis")
      if (!data.demo && data.mode !== "review") {
        const next = [...history, { at: new Date().toISOString(), category: data.failure_category }]
        setHistory(next)
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed")
    } finally {
      setLoading(false)
    }
  }

  // The results panel stays hidden until the first analysis is started; then the page splits.
  const showResults = loading || analysis !== MOCK_ANALYSIS

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    analysis.mode === "review"
      ? { id: "diagnosis", label: "Protocol Review", icon: <ClipboardCheck className="size-4" /> }
      : { id: "diagnosis", label: "Diagnosis", icon: <Stethoscope className="size-4" /> },
    { id: "sop", label: "Revised SOP", icon: <FileText className="size-4" /> },
    { id: "analytics", label: "Lab Analytics", icon: <BarChart3 className="size-4" /> },
  ]

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-4">
          <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <FlaskConical className="size-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight">BlotDoc</h1>
            <p className="text-xs text-slate-500">Western blot troubleshooting &amp; protocol review</p>
          </div>
          <Link href="/results" className="ml-auto text-sm font-medium text-indigo-700 hover:underline">
            Test results
          </Link>
        </div>
      </header>

      <main
        className={`mx-auto grid grid-cols-1 gap-6 px-6 py-6 ${
          showResults ? "max-w-7xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : "max-w-2xl"
        }`}
      >
        <div>
          <InputPanel
            mode={mode}
            onMode={setMode}
            file={file}
            onFile={setFile}
            context={context}
            onContext={setContext}
            protocol={protocol}
            onProtocol={setProtocol}
            loading={loading}
            onAnalyze={analyze}
            error={error}
          />
        </div>

        {showResults && (
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <nav className="flex gap-1 border-b border-slate-200 px-3 pt-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 rounded-t-md border-b-2 px-4 py-2 text-sm font-medium transition ${
                  tab === t.id
                    ? "border-indigo-600 text-indigo-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </nav>
          <div className="p-5">
            {loading && analysis === MOCK_ANALYSIS ? (
              <div className="flex items-center justify-center gap-2 py-20 text-sm text-slate-500">
                <Loader2 className="size-4 animate-spin" />
                {mode === "review" ? "Reviewing your protocol…" : "Analyzing your blot…"}
              </div>
            ) : (
            <>
            {analysis.demo && tab !== "analytics" && (
              <p className="mb-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                {analysis === MOCK_ANALYSIS
                  ? "Example result. Add a blot photo or a protocol on the left, then run an analysis to see your own."
                  : "Sample data. Add GROQ_API_KEY to .env.local to get live AI results."}
              </p>
            )}
            {tab === "diagnosis" && <DiagnosisTab analysis={analysis} submitted={submitted} />}
            {tab === "sop" && <SopTab text={analysis.revised_protocol_step} />}
            {tab === "analytics" && (
              <AnalyticsTab
                history={history}
                onClear={() => {
                  setHistory([])
                  localStorage.removeItem(HISTORY_KEY)
                }}
              />
            )}
            </>
            )}
          </div>
        </section>
        )}
      </main>
    </div>
  )
}
