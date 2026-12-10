"use client"

import { useEffect, useState } from "react"
import { ArrowRight, PanelLeftClose, PanelLeftOpen, FlaskConical, Stethoscope, FileText, History, ClipboardCheck, Loader2 } from "lucide-react"
import Link from "next/link"
import { InputPanel } from "./input-panel"
import { DiagnosisTab } from "./diagnosis-tab"
import { SopTab } from "./sop-tab"
import { HistoryTab } from "./history-tab"
import { EXAMPLES } from "@/lib/examples"
import { compressImage, makeThumbnail } from "@/lib/image"
import { MOCK_ANALYSIS } from "@/lib/mock-data"
import type { Analysis, HistoryEntry, Mode, QuickContext } from "@/lib/types"

type Tab = "diagnosis" | "sop" | "history"
const HISTORY_KEY = "labbench-history"
const HISTORY_MAX = 30

/** Save history, dropping the oldest entries if the browser's storage is full. */
function saveHistory(list: HistoryEntry[]): HistoryEntry[] {
  let next = list.slice(-HISTORY_MAX)
  while (next.length) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
      return next
    } catch {
      next = next.slice(1)
    }
  }
  localStorage.removeItem(HISTORY_KEY)
  return next
}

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
  const [activeId, setActiveId] = useState<string | undefined>()
  const [browsing, setBrowsing] = useState(false)
  const [thumbUrl, setThumbUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!file) return setThumbUrl(null)
    const url = URL.createObjectURL(file)
    setThumbUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])
  // Once results show, the input form folds into a slim "Input" sidebar to cut clutter.
  const [inputOpen, setInputOpen] = useState(true)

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
      setInputOpen(false)
      const sub = { protocol, context: context.bandInfo }
      setSubmitted(sub)
      setTab("diagnosis")
      if (!data.demo) {
        const thumb = file && mode === "troubleshoot" ? await makeThumbnail(file).catch(() => undefined) : undefined
        const entry: HistoryEntry = {
          id: crypto.randomUUID(),
          at: new Date().toISOString(),
          mode: data.mode === "review" ? "review" : "troubleshoot",
          category: data.failure_category,
          headline: data.mode === "review" ? data.failure_category : data.root_causes?.[0]?.title?.replace(/^\([^)]*\)\s*/, ""),
          thumb,
          analysis: data,
          submitted: { protocol: protocol.slice(0, 5000), context: context.bandInfo },
        }
        setActiveId(entry.id)
        setHistory((h) => saveHistory([...h, entry]))
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed")
    } finally {
      setLoading(false)
    }
  }

  // The results panel stays hidden until the first analysis is started; then the page splits.
  const hasResult = analysis !== MOCK_ANALYSIS
  const showResults = loading || hasResult || browsing
  const folded = showResults && !inputOpen && !loading

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    ...(hasResult || loading
      ? [
          analysis.mode === "review"
            ? { id: "diagnosis" as Tab, label: "Protocol Review", icon: <ClipboardCheck className="size-4" /> }
            : { id: "diagnosis" as Tab, label: "Diagnosis", icon: <Stethoscope className="size-4" /> },
          { id: "sop" as Tab, label: "Revised SOP", icon: <FileText className="size-4" /> },
        ]
      : []),
    { id: "history", label: history.length ? `History (${history.length})` : "History", icon: <History className="size-4" /> },
  ]

  /** Back to the landing page: clear inputs and results (history is kept). */
  function goHome() {
    if (loading) return
    setAnalysis(MOCK_ANALYSIS)
    setMode("troubleshoot")
    setFile(null)
    setProtocol("")
    setContext({ bandInfo: "", symptom: "", imageSource: "" })
    setError(null)
    setBrowsing(false)
    setActiveId(undefined)
    setTab("diagnosis")
    setInputOpen(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function openExample() {
    setInputOpen(false)
    setAnalysis(EXAMPLES[0].analysis)
    setSubmitted({ protocol: "", context: "" })
    setActiveId(undefined)
    setTab("diagnosis")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function openEntry(h: HistoryEntry) {
    if (!h.analysis) return
    setAnalysis(h.analysis)
    setInputOpen(false)
    setSubmitted(h.submitted || { protocol: "", context: "" })
    setActiveId(h.id)
    setTab("diagnosis")
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-6 py-3.5">
          <button
            onClick={goHome}
            aria-label="BlotDoc home"
            className="flex items-center gap-2.5 rounded-xl transition hover:opacity-80"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-sm">
              <FlaskConical className="size-5" />
            </span>
            <h1 className="text-xl font-bold tracking-tight">
              Blot<span className="text-indigo-600">Doc</span>
            </h1>
          </button>
          <nav className="ml-auto flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={() => {
                  setBrowsing(true)
                  setTab("history")
                }}
                className="whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-semibold text-slate-600 transition hover:text-indigo-700 sm:px-3 sm:text-sm"
              >
                Past blots ({history.length})
              </button>
            )}
            <Link
              href="/results"
              className="whitespace-nowrap rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700 sm:px-4 sm:text-sm"
            >
              How we tested it
            </Link>
          </nav>
        </div>
      </header>

      {!showResults && (
        <div className="bg-gradient-to-b from-indigo-50/70 to-white">
          <div className="mx-auto max-w-3xl px-6 pb-2 pt-12 text-center sm:pt-16">
            <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm ring-1 ring-indigo-100">
              For Western blots · free to try
            </p>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-slate-900 sm:text-5xl">
              Bad blot? Find out <span className="stain-text">what went wrong</span> in seconds
            </h2>
            <button
              onClick={openExample}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm shadow-md shadow-indigo-900/5 ring-1 ring-indigo-100 transition hover:-translate-y-px hover:shadow-lg hover:ring-indigo-300"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={EXAMPLES[0].image} alt="" className="h-9 w-14 rounded-full border border-slate-200 object-cover" />
              <span className="font-semibold text-slate-900">See it in action</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-indigo-600 text-white transition group-hover:bg-indigo-700">
                <ArrowRight className="size-4" />
              </span>
            </button>
          </div>
        </div>
      )}

      <main
        className={`mx-auto grid grid-cols-1 gap-6 px-6 ${
          !showResults
            ? "max-w-2xl pb-16 pt-8"
            : folded
              ? "max-w-6xl py-8 lg:grid-cols-[3.5rem_minmax(0,1fr)]"
              : "max-w-7xl py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        }`}
      >
        <div className="min-w-0">
          {folded && (
            <button
              onClick={() => setInputOpen(true)}
              aria-label="Show input"
              title="Show input"
              className="group flex w-full items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-700 lg:sticky lg:top-20 lg:w-14 lg:flex-col lg:gap-3 lg:px-0 lg:py-4"
            >
              <PanelLeftOpen className="size-5 shrink-0 text-indigo-600" />
              <span className="lg:[writing-mode:vertical-rl] lg:rotate-180">Input</span>
              {file && mode === "troubleshoot" && thumbUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={thumbUrl} alt="" className="ml-auto h-8 w-12 rounded-md border border-slate-200 object-cover lg:ml-0 lg:size-9" />
              )}
              <span className="ml-auto text-xs font-medium text-slate-400 lg:hidden">{file || protocol ? "Edit" : "Show"}</span>
            </button>
          )}
          <div className={folded ? "hidden" : ""}>
          {showResults && (
            <button
              onClick={() => setInputOpen(false)}
              className="mb-2 flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-slate-500 transition hover:text-indigo-700"
            >
              <PanelLeftClose className="size-4" /> Hide input
            </button>
          )}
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
        </div>

        {showResults && (
        <section className="h-fit rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(23,41,109,0.06)]">
          <nav className="flex gap-1 overflow-x-auto border-b border-slate-100 px-4 py-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  tab === t.id
                    ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </nav>
          <div className="p-6">
            {loading && !hasResult && tab !== "history" ? (
              <div className="flex items-center justify-center gap-2 py-20 text-sm text-slate-500">
                <Loader2 className="size-4 animate-spin" />
                {mode === "review" ? "Reviewing your protocol…" : "Analyzing your blot…"}
              </div>
            ) : (
            <>
            {analysis.example && tab !== "history" && (
              <div className="mb-4 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-2.5 text-sm text-indigo-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={EXAMPLES[0].image} alt="" className="h-12 w-20 rounded-lg border border-indigo-100 object-cover" />
                <span>
                  <b>Example result</b> for a simulated blot. Open <b>Input</b> to upload your own.
                </span>
              </div>
            )}
            {analysis.demo && hasResult && tab !== "history" && (
              <p className="mb-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                {analysis === MOCK_ANALYSIS
                  ? "Example result. Add a blot photo or a protocol on the left, then run an analysis to see your own."
                  : "Sample data. Add GROQ_API_KEY to .env.local to get live AI results."}
              </p>
            )}
            {tab === "diagnosis" && hasResult && <DiagnosisTab key={activeId} analysis={analysis} submitted={submitted} />}
            {tab === "sop" && hasResult && <SopTab text={analysis.revised_protocol_step} changes={analysis.sop_changes} />}
            {tab === "history" && (
              <HistoryTab
                history={history}
                activeId={hasResult ? activeId : undefined}
                onOpen={openEntry}
                onDelete={(h) => setHistory((list) => saveHistory(list.filter((x) => x !== h)))}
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
