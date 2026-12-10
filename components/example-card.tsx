import { ArrowRight } from "lucide-react"
import type { Example } from "@/lib/examples"

export function ExampleCard({ example, onOpen }: { example: Example; onOpen: () => void }) {
  const a = example.analysis
  const cause = a.root_causes[0]?.title.replace(/^\([^)]*\)\s*/, "")
  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(23,41,109,0.06)]">
      <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-indigo-600">See it in action</div>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:items-center">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={example.image} alt="Simulated Western blot with smiling bands" className="w-full rounded-xl border border-slate-200" />
          <figcaption className="mt-1 text-[11px] text-slate-400">Simulated blot, generated in code</figcaption>
        </figure>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100">
              {a.failure_category}
            </span>
            <span className="text-xs text-slate-500">{Math.round(a.confidence * 100)}% confidence</span>
          </div>
          <p>
            <span className="font-semibold text-slate-800">Likely cause: </span>
            <span className="text-slate-600">{cause}</span>
          </p>
          <p>
            <span className="font-semibold text-slate-800">First fix: </span>
            <span className="text-slate-600">{a.checklist[0]?.text}</span>
          </p>
          <button
            onClick={onOpen}
            className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 px-4 py-1.5 text-sm font-semibold text-indigo-700 transition hover:border-indigo-400 hover:bg-indigo-50"
          >
            Open full example <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
