"use client"

import { useEffect, useState } from "react"
import { Calculator } from "lucide-react"
import { GEL_PRESETS, loadingCalc } from "@/lib/protocol-check"

interface Props {
  concern: "too_little" | "too_much"
  suggestedUg?: number
  currentUg?: number
}

const field = "rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs outline-none focus:border-indigo-500"

/** Shown only when a loading problem is suspected: checks the load fits the well. */
export function LoadingCard({ concern, suggestedUg, currentUg }: Props) {
  const [gel, setGel] = useState(GEL_PRESETS[0].id)
  const [customUl, setCustomUl] = useState("")
  const [conc, setConc] = useState("")
  const [bufferX, setBufferX] = useState(4)
  const [target, setTarget] = useState(String(suggestedUg ?? ""))
  useEffect(() => setTarget(String(suggestedUg ?? "")), [suggestedUg])

  const preset = GEL_PRESETS.find((g) => g.id === gel)
  const wellUl = gel === "custom" ? Number(customUl) : preset?.wellUl ?? 0
  const c = Number(conc)
  const t = Number(target)
  const ready = wellUl > 0 && c > 0 && t > 0
  const r = ready ? loadingCalc(wellUl, c, bufferX, t) : null

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50/40 p-4">
      <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
        <Calculator className="size-4 text-amber-600" />
        Possible loading issue: {concern === "too_little" ? "too little protein" : "too much protein"}
      </h3>
      <p className="mb-3 text-xs text-slate-600">
        {concern === "too_little"
          ? "Check whether a higher load actually fits your wells."
          : "Work out the volumes for a lower load."}
        {currentUg !== undefined && ` Your protocol loads ${currentUg} µg.`}
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        <label className="text-xs text-slate-700">
          Gel / well format
          <select value={gel} onChange={(e) => setGel(e.target.value)} className={`mt-0.5 w-full ${field}`}>
            {GEL_PRESETS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}{g.label.includes("µL") ? "" : ` – ${g.wellUl} µL`}
              </option>
            ))}
            <option value="custom">Other (enter well volume)</option>
          </select>
        </label>
        {gel === "custom" ? (
          <label className="text-xs text-slate-700">
            Max well volume (µL)
            <input value={customUl} onChange={(e) => setCustomUl(e.target.value)} inputMode="decimal" placeholder="e.g. 25" className={`mt-0.5 w-full ${field}`} />
          </label>
        ) : (
          <div />
        )}
        <label className="text-xs text-slate-700">
          Lysate concentration (µg/µL, from BCA/Bradford)
          <input value={conc} onChange={(e) => setConc(e.target.value)} inputMode="decimal" placeholder="e.g. 1.5" className={`mt-0.5 w-full ${field}`} />
        </label>
        <label className="text-xs text-slate-700">
          Loading buffer
          <select value={bufferX} onChange={(e) => setBufferX(Number(e.target.value))} className={`mt-0.5 w-full ${field}`}>
            {[2, 4, 6].map((x) => (
              <option key={x} value={x}>
                {x}× (lysate = {Math.round(((x - 1) / x) * 100)}% of volume)
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs text-slate-700">
          Target load (µg per lane){suggestedUg ? " – suggested by the analysis" : ""}
          <input value={target} onChange={(e) => setTarget(e.target.value)} inputMode="decimal" placeholder="e.g. 30" className={`mt-0.5 w-full ${field}`} />
        </label>
      </div>

      {r && (
        <div className={`mt-3 rounded-md border p-3 text-sm ${r.fits ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"}`}>
          <p className="font-medium text-slate-800">
            {r.fits ? "✅ Fits." : "❌ Doesn't fit."} This well holds up to <b>{wellUl} µL</b>, so the most you can load at {c} µg/µL with{" "}
            {bufferX}× buffer is <b>~{r.maxUg} µg</b>.
          </p>
          <p className="mt-1 text-slate-700">
            For {t} µg: {r.lysateUl} µL lysate + {r.bufferUl} µL {bufferX}× buffer = <b>{r.totalUl} µL</b>.
          </p>
          {!r.fits && (
            <ul className="mt-1.5 list-disc pl-5 text-xs text-slate-700">
              <li>Concentrate the lysate (or lyse in less buffer next time).</li>
              <li>Use a comb with fewer, larger wells or a thicker (1.5 mm) gel.</li>
              {bufferX < 6 && <li>Use a more concentrated loading buffer (e.g. 6×) so more of the well is lysate.</li>}
              <li>Never overfill: overflow contaminates neighbouring lanes.</li>
            </ul>
          )}
          {r.fits && r.totalUl > wellUl * 0.9 && (
            <p className="mt-1 text-xs text-amber-800">This is close to the well's maximum. Load carefully to avoid overflow.</p>
          )}
          {preset && gel !== "custom" && <p className="mt-1 text-[11px] text-slate-500">Well volume: {preset.source} product specifications (maximum).</p>}
        </div>
      )}
    </div>
  )
}
