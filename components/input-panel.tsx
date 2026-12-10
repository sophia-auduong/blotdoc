"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, FileUp, ImagePlus, Loader2, Microscope, X } from "lucide-react"
import { MAX_CONTEXT_CHARS, protocolLimit, type ImageSource, type Mode, type QuickContext } from "@/lib/types"

const EXAMPLE = `Protocol:
- 10% SDS-PAGE, 30 ug lysate/lane, ran at 200 V, room temp, no cooling
- Semi-dry transfer to PVDF, 25 V, 30 min
- Blocked 30 min in 1% milk/TBST
- Primary (anti-pERK) 1:200 in 1% milk, 2 h RT
- 1 x 5 min TBST wash
- HRP secondary 1:1000, 1 h RT
- 1 x 5 min TBST wash
- ECL, 5 min first exposure on film`

const EXAMPLE_CONTEXT: QuickContext = {
  bandInfo: "Single target band, p-ERK ~42/44 kDa; no loading control on this blot",
  symptom: "Whole membrane dark/hazy, target band barely visible",
  imageSource: "film",
  expectedDiff: false,
}

const SOURCES: { value: ImageSource; label: string }[] = [
  { value: "", label: "Not sure" },
  { value: "original", label: "Original imager file" },
  { value: "screen", label: "Photo of a screen" },
  { value: "film", label: "Film / scan of film" },
]

const PROTOCOL_FILE_TYPES = ".txt,.md,.docx,.pdf"

interface Props {
  mode: Mode
  onMode: (m: Mode) => void
  file: File | null
  onFile: (f: File | null) => void
  context: QuickContext
  onContext: (c: QuickContext) => void
  protocol: string
  onProtocol: (s: string) => void
  loading: boolean
  onAnalyze: () => void
  error: string | null
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"

// One-tap descriptions of what the blot LOOKS like (never causes). In testing, a short
// description raised diagnosis accuracy from 2 of 7 blots (image only) to 7 of 7.
const SYMPTOMS = [
  "Dark or hazy background",
  "Faint bands",
  "Solid black bands",
  "Extra bands",
  "Curved (smiling) bands",
  "Distorted bands",
  "Some lanes fainter",
  "Smears",
  "Spots or blotches",
  "Uneven lane widths",
]

const symptomParts = (text: string) => text.split(/\s*;\s*/).filter(Boolean)

/** Add or remove a symptom phrase, keeping anything the user typed. */
function toggleSymptom(text: string, sym: string) {
  const parts = symptomParts(text)
  return (parts.includes(sym) ? parts.filter((p) => p !== sym) : [...parts, sym]).join("; ")
}

export function InputPanel(props: Props) {
  const { mode, onMode, file, onFile, context, onContext, protocol, onProtocol, loading, onAnalyze, error } = props
  const review = mode === "review"
  const imageRef = useRef<HTMLInputElement>(null)
  const protocolFileRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [protocolDragging, setProtocolDragging] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [extracting, setExtracting] = useState(false)
  const [protocolFile, setProtocolFile] = useState<string | null>(null)
  const [protocolError, setProtocolError] = useState<string | null>(null)

  useEffect(() => {
    if (!file) return setPreview(null)
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function acceptImage(f?: File) {
    if (f && f.type.startsWith("image/")) onFile(f)
  }

  async function loadProtocolFile(f?: File) {
    if (!f) return
    setExtracting(true)
    setProtocolError(null)
    try {
      const body = new FormData()
      body.append("file", f)
      const res = await fetch("/api/extract", { method: "POST", body })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Couldn't read this file.")
      onProtocol(data.text)
      setProtocolFile(data.fileName)
    } catch (e) {
      setProtocolError(e instanceof Error ? e.message : "Couldn't read this file.")
    } finally {
      setExtracting(false)
    }
  }

  const set = (patch: Partial<QuickContext>) => onContext({ ...context, ...patch })
  const hasInput = review
    ? !!protocol.trim()
    : !!file || !!protocol.trim() || !!context.symptom.trim() || !!context.bandInfo.trim()
  const hasImage = !!file && !review
  const limit = protocolLimit(hasImage)
  const tooLong = protocol.length > limit
  // Photo-only diagnosis is unreliable (the vision model misreads band shapes),
  // so a photo needs at least a symptom button or a few words.
  const needSymptom = hasImage && !context.symptom.trim()

  const bandField = (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-800">
        {review ? "Target & loading control" : "Which band is which?"}
        <span className="font-normal text-slate-400"> (target name optional)</span>
        <span className="ml-2 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-100">
          Recommended
        </span>
      </span>
      <input
        maxLength={MAX_CONTEXT_CHARS}
        value={context.bandInfo}
        onChange={(e) => set({ bandInfo: e.target.value })}
        placeholder={
          review
            ? "e.g. target ~60 kDa; vinculin loading control ~124 kDa"
            : "e.g. Top = vinculin loading control ~124 kDa; lower = target ~45 kDa (no name needed)"
        }
        className={inputCls}
      />
    </label>
  )

  const protocolField = (
    <div>
      <div className="mb-1 flex items-end justify-between gap-2">
        <span className="text-sm font-medium text-slate-800">
          {review ? "Your protocol" : "Protocol"}
          <span className="font-normal text-slate-400"> · paste it, or drop a .txt, .docx or .pdf</span>
        </span>
        <div className="flex shrink-0 items-center gap-3">
          {!review && (
            <button
              onClick={() => {
                onProtocol(EXAMPLE)
                onContext(EXAMPLE_CONTEXT)
              }}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Load example
            </button>
          )}
          <button
            onClick={() => protocolFileRef.current?.click()}
            className="flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700"
          >
            <FileUp className="size-3.5" /> Upload file
          </button>
        </div>
      </div>
      <input
        ref={protocolFileRef}
        type="file"
        accept={PROTOCOL_FILE_TYPES}
        className="hidden"
        onChange={(e) => {
          loadProtocolFile(e.target.files?.[0])
          e.target.value = ""
        }}
      />
      <div
        className="relative"
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes("Files")) {
            e.preventDefault()
            setProtocolDragging(true)
          }
        }}
        onDragLeave={() => setProtocolDragging(false)}
        onDrop={(e) => {
          if (!e.dataTransfer.files.length) return
          e.preventDefault()
          setProtocolDragging(false)
          loadProtocolFile(e.dataTransfer.files[0])
        }}
      >
        <textarea
          value={protocol}
          onChange={(e) => {
            onProtocol(e.target.value)
            if (!e.target.value) setProtocolFile(null)
          }}
          rows={review ? 12 : 7}
          placeholder={"Paste your protocol steps, e.g.\n- Blocked 30 min in 1% milk\n- Primary 1:200 overnight 4 C…"}
          className={`w-full resize-y rounded-xl border bg-white p-3 font-mono text-xs leading-relaxed text-slate-800 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 ${
            protocolDragging ? "border-2 border-dashed border-indigo-500 bg-indigo-50" : "border-slate-200"
          }`}
        />
        {(protocolDragging || extracting) && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-indigo-50/90 text-sm font-medium text-indigo-700">
            {extracting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" /> Reading file…
              </span>
            ) : (
              "Drop protocol file to load it"
            )}
          </div>
        )}
      </div>
      <div className="mt-1 flex justify-between gap-2 text-xs">
        <span className="text-slate-500">{protocolFile && `Loaded from ${protocolFile}. Check the text before analyzing.`}</span>
        {(protocol.length > 0 || tooLong) && (
          <span className={tooLong ? "text-amber-700" : "text-slate-400"}>
            {protocol.length.toLocaleString()} / {limit.toLocaleString()} chars{hasImage ? " (with image)" : ""}
          </span>
        )}
      </div>
      {tooLong && (
        <p className="mt-1 text-xs text-amber-700">
          {hasImage
            ? `With an image attached, the protocol can be up to ${limit.toLocaleString()} characters (about 20 lines). Keep only the key steps (load, run, transfer, blocking, antibodies, washes, detection) or remove the image.`
            : `Protocols can be up to ${limit.toLocaleString()} characters (about 1½ pages). Remove sections that aren't part of the Western blot workflow.`}
        </p>
      )}
      {protocolError && <p className="mt-1 text-xs text-red-700">{protocolError}</p>}
    </div>
  )

  return (
    <section className="space-y-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(23,41,109,0.06)] sm:p-7">
      {/* Mode toggle */}
      <div>
        <div className="grid grid-cols-2 gap-1 rounded-full bg-slate-100 p-1 text-sm font-semibold">
          {(
            [
              ["troubleshoot", "Troubleshoot blot image", Microscope],
              ["review", "Review protocol", ClipboardCheck],
            ] as const
          ).map(([value, label, Icon]) => (
            <button
              key={value}
              onClick={() => onMode(value)}
              aria-pressed={mode === value}
              className={`flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs transition sm:text-sm ${
                mode === value
                  ? "bg-indigo-500 text-white shadow-md ring-1 ring-indigo-600"
                  : "text-slate-500 hover:bg-white/70 hover:text-indigo-700"
              }`}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-[15px] text-slate-600">
          {review
            ? "Want a second opinion on your protocol? We'll give you some suggestions."
            : "Don't know what happened with your Western blot? Let's find out."}
        </p>
      </div>

      {!review ? (
        <>
          {/* Image */}
          {preview ? (
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Uploaded blot" className="mx-auto max-h-72 object-contain" />
              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2 text-xs text-slate-600">
                <span className="truncate">{file?.name}</span>
                <button onClick={() => onFile(null)} className="flex items-center gap-1 text-slate-500 hover:text-red-600">
                  <X className="size-3.5" /> Remove
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => imageRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragging(false)
                acceptImage(e.dataTransfer.files[0])
              }}
              className={`flex h-48 w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed text-[15px] transition ${
                dragging
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-indigo-200 bg-indigo-50/40 text-slate-600 hover:border-indigo-400 hover:bg-indigo-50"
              }`}
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
                <ImagePlus className="size-5" />
              </span>
              <span>
                <span className="font-semibold text-indigo-700">Upload your blot</span> or drag it here
              </span>
              <span className="text-xs text-slate-400">PNG or JPG · the original imager file works best</span>
            </button>
          )}
          <input ref={imageRef} type="file" accept="image/*" className="hidden" onChange={(e) => acceptImage(e.target.files?.[0])} />

          {/* Symptoms */}
          <div role="group" aria-labelledby="symptom-label">
            <span id="symptom-label" className="mb-1 block text-sm font-medium text-slate-800">
              What looks wrong?{" "}
              <span className={needSymptom ? "font-medium text-amber-700" : "font-normal text-slate-400"}>
                {hasImage ? "(pick at least one with a photo)" : "(tap all that apply)"}
              </span>
            </span>
            <SymptomCarousel
              selected={symptomParts(context.symptom)}
              onToggle={(sym) => set({ symptom: toggleSymptom(context.symptom, sym) })}
            />
            <input
              maxLength={MAX_CONTEXT_CHARS}
              value={context.symptom}
              onChange={(e) => set({ symptom: e.target.value })}
              placeholder="…or describe it in your own words"
              aria-label="Describe what looks wrong"
              className={inputCls}
            />
          </div>

          <div className="space-y-2">
            {bandField}
            <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={!!context.expectedDiff}
                onChange={(e) => set({ expectedDiff: e.target.checked })}
                className="mt-0.5 size-4 accent-indigo-600"
              />
              <span>
                Differences between lanes are expected
                <span className="text-slate-400"> (e.g. treatment changes expression)</span>
              </span>
            </label>
          </div>

          {/* Optional details */}
          <details className="group rounded-2xl border border-slate-200 open:bg-slate-50/50">
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm [&::-webkit-details-marker]:hidden">
              <span className="font-semibold text-slate-800">Add your protocol for a sharper diagnosis</span>
              <span className="text-slate-400">· optional</span>
              <ChevronDown className="ml-auto size-4 text-slate-400 transition group-open:rotate-180" aria-hidden />
            </summary>
            <div className="space-y-4 border-t border-slate-200 px-4 pb-4 pt-3">
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-slate-800">Image source</span>
                <select
                  value={context.imageSource}
                  onChange={(e) => set({ imageSource: e.target.value as ImageSource })}
                  className={inputCls}
                >
                  {SOURCES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              {protocolField}
            </div>
          </details>
        </>
      ) : (
        <>
          {protocolField}
          {bandField}
        </>
      )}

      {needSymptom && (
        <p className="text-xs text-amber-700">
          Tap at least one &ldquo;What looks wrong?&rdquo; option (or describe it). The AI can misread band shapes from a
          photo alone, and this makes the diagnosis much more accurate.
        </p>
      )}

      {error && <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <button
        onClick={onAnalyze}
        disabled={loading || extracting || !hasInput || tooLong || needSymptom}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-[15px] font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:-translate-y-px hover:bg-indigo-700 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : review ? (
          <ClipboardCheck className="size-4" />
        ) : (
          <Microscope className="size-4" />
        )}
        {loading ? (review ? "Reviewing…" : "Analyzing…") : review ? "Review my protocol" : "Find the problem"}
      </button>
      <p className="text-center text-[11px] leading-snug text-slate-400">
        Your image and text are sent to Groq, a third-party AI service, to produce the analysis. BlotDoc doesn&apos;t
        store your uploads; past results, with a small copy of your photo, are saved only in this browser. Don&apos;t upload confidential or unpublished
        data you can&apos;t share.
      </p>
    </section>
  )
}

function SymptomCarousel({ selected, onToggle }: { selected: string[]; onToggle: (sym: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = () => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 })
  }
  useEffect(() => {
    update()
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const spin = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" })
  }

  const arrow =
    "absolute top-1/2 z-10 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-indigo-400 hover:text-indigo-700"

  return (
    <div className="relative mb-2">
      {!edges.start && (
        <button type="button" aria-label="Show previous options" onClick={() => spin(-1)} className={`${arrow} left-0`}>
          <ChevronLeft className="size-4" />
        </button>
      )}
      <div
        ref={track}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          maskImage: `linear-gradient(to right, ${edges.start ? "#000" : "transparent"} 0, #000 2.5rem, #000 calc(100% - 2.5rem), ${edges.end ? "#000" : "transparent"} 100%)`,
        }}
      >
        {SYMPTOMS.map((sym) => {
          const on = selected.includes(sym)
          return (
            <button
              key={sym}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(sym)}
              className={`shrink-0 snap-start whitespace-nowrap rounded-full border px-2.5 py-1 text-xs transition ${
                on
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-300 bg-white text-slate-600 hover:border-indigo-400 hover:text-indigo-700"
              }`}
            >
              {sym}
            </button>
          )
        })}
      </div>
      {!edges.end && (
        <button type="button" aria-label="Show more options" onClick={() => spin(1)} className={`${arrow} right-0`}>
          <ChevronRight className="size-4" />
        </button>
      )}
    </div>
  )
}
