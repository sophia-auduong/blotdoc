import { NextResponse } from "next/server"
import { knowledgeFor } from "@/lib/knowledge-base"
import { checksForPrompt, parseProtocol, runChecks } from "@/lib/protocol-check"
import { MOCK_ANALYSIS } from "@/lib/mock-data"
import { checkVisitorLimit, recordVisitorUse, visitorId } from "@/lib/usage-limit"
import { MAX_CONTEXT_CHARS, protocolLimit, type Analysis, type Likelihood, type RiskLevel } from "@/lib/types"

export const maxDuration = 30

const MODEL = process.env.GROQ_MODEL || "qwen/qwen3.8-27b"
// Groq's free tier allows ~1,000 output tokens per minute for this model, so
// each answer is capped below that and the prompt asks for concise wording.
const MAX_OUTPUT_TOKENS = 900
const AI_TIMEOUT_MS = 25_000 // under the route's 30 s limit, so users get a clear message
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_IMAGE_BASE64 = 4_000_000 // ~3 MB image; the browser sends ≤1024 px JPEGs, far smaller

const JSON_SPEC = `Respond ONLY with a valid JSON object matching this exact structure:
{
  "issues": ["string (each visible problem, most important first, 1-3 items; e.g. High Background, Weak Signal, Nonspecific Bands, Poor Transfer, Signal Saturation, Smiling Bands, Run Distortion, Degradation, Loading Control Issue; or 'No Major Issues' for a clean blot)"],
  "confidence": 0.85,
  "visual_diagnosis": {
    "summary": "string",
    "observations": [{ "label": "string", "value": "string" }]
  },
  "root_causes": [{ "issue": "string (one of issues)", "title": "string", "detail": "string", "likelihood": "High" }],
  "checklist": [{ "id": "step-1", "text": "string", "hint": "string" }],
  "sop_changes": [{ "original": "string (the user's step as written, shortened; or 'Not stated' if their protocol doesn't give it)", "revised": "string (the improved step)", "why": "string (reason, tied to what you saw)" }],
  "citation": "string (names of the sources used)",
  "assumptions": ["string"],
  "loading_concern": "none",
  "suggested_load_ug": 30
}
Rules: "confidence" is a number between 0 and 1. "likelihood" must be "High", "Medium", or "Low".
Never give opposite fixes for the same setting (e.g. raise AND dilute antibody); if the direction is unclear, say "titrate".
Provide 3 observations, 3 root_causes, and 4 checklist items in total, shared across the issues (cover each issue at least once).
Root causes and checklist: for each issue, use the matching FAILURE PATTERNS entry first, and put its named "Fix:" actions in the checklist before general advice.
"issues": list a second or third issue ONLY if it is clearly visible on its own; most blots have one. With no description from the user, default to one issue unless a second is unmistakable. Never list a cause as an issue (e.g. low protein load explains Weak Signal; it is not a separate "Loading Control Issue" unless the loading control itself is uneven).
Be concise: summary under 35 words; each observation value and detail under 18 words; each hint under 12 words; "sop_changes": 1-3 items, only steps you would change, most important first; each original, revised and why under 15 words.
"assumptions": list what you had to assume because information was missing (e.g. which band is the loading control, the image source, the protocol). Use an empty list if nothing important was assumed.`

// Review mode reuses the same fields with different meanings, so the UI and
// parsing stay shared:
//   failure_category -> one-line headline   visual_diagnosis -> overall assessment
//   root_causes      -> vulnerabilities      (likelihood = severity)
//   checklist        -> improvements         sop_changes -> original vs improved steps
const REVIEW_SPEC = `This is a PRE-RUN PROTOCOL REVIEW: nothing has failed yet. Find weaknesses that could cause a failed blot and suggest improvements.
Respond ONLY with a valid JSON object matching this exact structure:
{
  "risk_level": "Moderate",
  "failure_category": "string (one-line headline of the main risk, e.g. 'Transfer settings risk losing a small target')",
  "confidence": 0.8,
  "visual_diagnosis": {
    "summary": "string (overall assessment of the protocol)",
    "observations": [{ "label": "string (key parameter, e.g. Membrane)", "value": "string (what the protocol uses and whether it fits)" }]
  },
  "root_causes": [{ "title": "string (vulnerability)", "detail": "string (why it is a risk and what failure it would cause)", "likelihood": "High" }],
  "checklist": [{ "id": "step-1", "text": "string (specific improvement)", "hint": "string (source or reason)" }],
  "sop_changes": [{ "original": "string (the step as written in the protocol, shortened; or 'Not stated' if missing)", "revised": "string (the improved step)", "why": "string (reason)" }],
  "citation": "string (names of the sources used)",
  "assumptions": ["string"],
  "loading_concern": "none",
  "suggested_load_ug": 30,
}
Rules: "risk_level" is "Low", "Moderate" or "High" (overall chance this protocol produces a failed or unreliable blot). "likelihood" here means SEVERITY: "High", "Medium" or "Low". "confidence" (0-1) is how confident you are in the review.
Provide exactly 3 observations, 0-3 vulnerabilities (only real defects; do not invent problems), and 3-4 improvements.
A sound protocol gets "risk_level": "Low" with 0 or 1 minor vulnerabilities; "Low" is a normal, expected answer. Never list as a vulnerability: a setting the automated checks verified OK, a value you merely cannot verify (e.g. a typical dilution like 1:1000 with no datasheet) - put "check the datasheet" in the checklist instead - or a setting the reference notes do not contradict.
Be very concise: summary under 35 words; each value, detail and hint under 18 words; "sop_changes": 1-3 items, only steps you would change, most important first; each original, revised and why under 15 words.
"assumptions": what you had to assume (e.g. target size, apparatus). Empty list if nothing important was assumed.`

const SYSTEM_INSTRUCTIONS = `You are LabBench Copilot, a senior wet-lab postdoc specializing in Western blot troubleshooting.
You work in two modes: TROUBLESHOOT (diagnose a failed blot from an image and/or description) and REVIEW (check a protocol before it is run for vulnerabilities and improvements). The user message says which mode applies.
Analyze the uploaded gel/blot image (if provided) and the user's protocol and description.
Ground your diagnosis, root causes, and revised SOP in the reference notes below, and name the sources you relied on in the "citation" field.
Only cite a source for advice that actually appears under that source; advice from the "General lab practice" section is cited as "General lab practice".
Start each root cause or vulnerability "title" with the protocol step it belongs to in parentheses, e.g. "(Transfer) Poor gel-membrane contact" or "(Run) Gel overheating". Steps: Sample prep & loading, Run, Transfer, Blocking, Antibodies, Washing, Detection. (Protein amount/loading problems belong to "Sample prep & loading", not "Run".)
Keep RUN (gel electrophoresis) and TRANSFER (gel-to-membrane) settings distinct; never apply one step's voltage/current numbers to the other.
NUMBERS RULE: only recommend specific voltages, currents, times, temperatures, concentrations or dilutions that appear in the reference notes. If the notes give no number for a setting, do not invent one; say to follow the apparatus/antibody manufacturer's instructions. Do not flag a setting as wrong unless the notes contradict it.
Before flagging anything, check the user's values against every relevant rule in the notes, including detection-specific rules (e.g. blocker choice, secondary dilution limits, wash counts for fluorescent blots).
Judge antibody specificity and antibody concentration separately: clean, well-defined bands show good specificity but do not rule out low concentration. Faint but clean bands with no background, evenly across all lanes, point to low antibody concentration OR low protein load: if the loading control is also faint, favor low protein load; if the loading control is strong, favor low primary/secondary concentration. Unevenly faint lanes point to transfer problems instead.
The user may keep the target protein confidential and name only the loading control/housekeeping protein. Then never ask for or guess the target's identity; call it "the target band" and judge it by its position relative to the loading control. Any visible band that is not the named control is the target (or a non-specific band); never conclude the target is absent just because it was not described. Use the loading control to separate loading/transfer problems from antibody problems. Do not list the target's identity as a missing assumption; mention target size only where it changes advice (e.g. membrane pore size).
If no image is provided, base the visual diagnosis on the described symptom and say so.
When reading an image, follow the "READING THE IMAGE" rules in the expert notes. When the user gives little or no context, keep confidence moderate and list your assumptions.`

// Whitespace costs output tokens too, so ask for compact JSON.
const COMPACT = `Output compact JSON on a single line with no indentation.
"loading_concern": "too_little", "too_much" or "none" - set it only when the evidence (faint bands with a faint loading control, overloaded/smeared lanes, or a load outside the reference ranges) points to a protein-loading problem. "suggested_load_ug": the load (ug per lane) you recommend, or null.`

// Qwen-style models may emit <think>…</think> before the JSON; strip it and
// pull out the outermost JSON object.
function extractJson(text: string): unknown {
  const cleaned = text.replace(/<think>[\s\S]*?<\/think>/g, "").trim()
  const start = cleaned.indexOf("{")
  const end = cleaned.lastIndexOf("}")
  if (start === -1 || end === -1) throw new Error("No JSON object in model output")
  return JSON.parse(cleaned.slice(start, end + 1))
}

// Only keep list items that are objects (the AI occasionally returns strings or a single object).
const list = (v: unknown): any[] => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : [])

function normalize(raw: any): Analysis {
  const asLikelihood = (v: unknown): Likelihood =>
    v === "High" || v === "Medium" || v === "Low" ? v : "Medium"
  let confidence = Number(raw?.confidence)
  if (!Number.isFinite(confidence)) confidence = 0.5
  if (confidence > 1) confidence = confidence / 100
  const risk: RiskLevel | undefined =
    raw?.risk_level === "Low" || raw?.risk_level === "Moderate" || raw?.risk_level === "High" ? raw.risk_level : undefined
  return {
    risk_level: risk,
    failure_category: String(
      (Array.isArray(raw?.issues) && raw.issues.filter((x: unknown) => typeof x === "string" && x.trim()).slice(0, 3).join(" + ")) ||
        raw?.failure_category ||
        "Unclassified",
    ),
    confidence: Math.max(0, Math.min(1, confidence)),
    visual_diagnosis: {
      summary: String(raw?.visual_diagnosis?.summary || ""),
      observations: list(raw?.visual_diagnosis?.observations).map((o: any) => ({
        label: String(o?.label ?? ""),
        value: String(o?.value ?? ""),
      })),
    },
    issues: Array.isArray(raw?.issues)
      ? raw.issues.filter((x: unknown) => typeof x === "string" && x.trim()).map((x: string) => x.trim()).slice(0, 3)
      : undefined,
    root_causes: list(raw?.root_causes).map((c: any) => ({
      issue: typeof c?.issue === "string" && c.issue.trim() ? c.issue.trim() : undefined,
      title: String(c?.title ?? ""),
      detail: String(c?.detail ?? ""),
      likelihood: asLikelihood(c?.likelihood),
    })),
    checklist: list(raw?.checklist).map((c: any, i: number) => ({
      id: String(c?.id || `step-${i + 1}`),
      text: String(c?.text ?? ""),
      hint: String(c?.hint ?? ""),
    })),
    sop_changes: list(raw?.sop_changes)
      .map((c: any) => ({
        original: String(c?.original ?? "").trim() || "Not stated",
        revised: String(c?.revised ?? "").trim(),
        why: String(c?.why ?? "").trim(),
      }))
      .filter((c: { revised: string }) => c.revised)
      .slice(0, 4),
    revised_protocol_step: String(
      raw?.revised_protocol_step ||
        list(raw?.sop_changes)
          .map((c: any, i: number) => (c?.revised ? `${i + 1}. ${String(c.revised).trim()}` : ""))
          .filter(Boolean)
          .join("\n"),
    ),
    citation: String(raw?.citation || ""),
    assumptions: Array.isArray(raw?.assumptions) ? raw.assumptions.map(String).filter(Boolean) : [],
    loading_concern: raw?.loading_concern === "too_little" || raw?.loading_concern === "too_much" ? raw.loading_concern : "none",
    suggested_load_ug: Number.isFinite(Number(raw?.suggested_load_ug)) && Number(raw?.suggested_load_ug) > 0 ? Number(raw.suggested_load_ug) : undefined,
  }
}

const IMAGE_SOURCE_LABEL: Record<string, string> = {
  original: "original image file from the imager",
  screen: "photo of a computer screen (expect pixel grain/moire - not membrane background)",
  film: "film or a scan/photo of film (expect film grain - not membrane background)",
}

// With only an image and no context, the AI must not sound highly certain.
const IMAGE_ONLY_MAX_CONFIDENCE = 0.7

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 })
    const review = body.mode === "review"
    const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")
    const bandInfo = str(body.bandInfo, MAX_CONTEXT_CHARS)
    const symptom = str(body.symptom, MAX_CONTEXT_CHARS)
    const imageSource = str(body.imageSource, 20)
    const expectedDiff = body.expectedDiff === true

    // Review mode is protocol-only; ignore any image sent with it.
    let imageBase64: string | undefined
    let mimeType: string | undefined
    if (!review && body.imageBase64) {
      if (
        typeof body.imageBase64 !== "string" ||
        body.imageBase64.length > MAX_IMAGE_BASE64 ||
        !ALLOWED_IMAGE_TYPES.includes(body.mimeType) ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(body.imageBase64)
      )
        return NextResponse.json({ error: "That image couldn't be read. Upload a JPG, PNG or WebP file." }, { status: 400 })
      imageBase64 = body.imageBase64
      mimeType = body.mimeType
    }
    const protocol = str(body.protocol, protocolLimit(!!imageBase64))
    const hasContext = !!(protocol || bandInfo || symptom)

    const checks = runChecks(parseProtocol(protocol, bandInfo))

    if (review && !protocol) {
      return NextResponse.json({ error: "Add a protocol to review." }, { status: 400 })
    }
    if (!hasContext && !imageBase64) {
      return NextResponse.json({ error: "Add a blot image or a protocol to analyze." }, { status: 400 })
    }

    // No key yet → serve demo data so the UI can be tested.
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ ...MOCK_ANALYSIS, mode: review ? "review" : "troubleshoot", checks })
    }

    const visitor = visitorId(req)
    const overLimit = checkVisitorLimit(visitor)
    if (overLimit) return NextResponse.json({ error: overLimit, limit: "visitor" }, { status: 429 })

    const userContent: any[] = [
      {
        type: "text",
        text: (review
          ? [
              "MODE: REVIEW. Review this Western blot protocol before it is run.",
              `Target / loading control (target name may be withheld): ${bandInfo || "(not provided)"}`,
              `Protocol:\n${protocol}`,
              checksForPrompt(checks),
              REVIEW_SPEC,
              COMPACT,
            ]
          : [
              "MODE: TROUBLESHOOT. Analyze this failed Western blot.",
              `Which band is which (target name may be withheld): ${bandInfo || "(not provided)"}`,
              `What looks wrong (user's words): ${symptom || "(not provided)"}`,
              expectedDiff
                ? "User says target differences between lanes are EXPECTED (e.g. treatment changes expression): do not call uneven target intensity a failure unless lane widths or the loading control are also uneven."
                : "",
              `Image source: ${IMAGE_SOURCE_LABEL[imageSource] || "(not provided)"}`,
              `Protocol:\n${protocol || "(not provided)"}`,
              protocol ? checksForPrompt(checks) : "",
              JSON_SPEC,
              COMPACT,
            ]
        )
          .filter(Boolean)
          .join("\n\n"),
      },
    ]
    if (imageBase64 && mimeType) {
      userContent.push({ type: "image_url", image_url: { url: `data:${mimeType};base64,${imageBase64}` } })
    }

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
      body: JSON.stringify({
        model: MODEL,
        temperature: 0,
        max_tokens: MAX_OUTPUT_TOKENS,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: `${SYSTEM_INSTRUCTIONS}\n\n${knowledgeFor([protocol, bandInfo, symptom].join(" "), { hasProtocol: !!protocol, hasImage: !!imageBase64, symptomText: review ? "" : symptom, protocolChars: protocol.length })}` },
          { role: "user", content: userContent },
        ],
      }),
    })

    const json = await res.json().catch(() => ({}))
    if (/request too large/i.test(json?.error?.message || "")) {
      console.warn("Groq request too large:", json?.error?.message)
      return NextResponse.json(
        { error: `This request is too large for the free AI tier. Shorten the protocol (keep only the Western blot steps)${imageBase64 && protocol ? ", or run it without the image" : ""} and try again.` },
        { status: 413 },
      )
    }
    if (res.status === 429 || json?.error?.code === "rate_limit_exceeded" || /tokens per minute|TPM|OTPM/i.test(json?.error?.message || "")) {
      const wait = Math.ceil(Number(res.headers.get("retry-after")) || 20)
      const daily = /per day|TPD|RPD/i.test(json?.error?.message || "")
      const when = wait > 90 ? `${Math.ceil(wait / 60)} minutes` : `${wait} seconds`
      console.warn("Groq rate limit:", json?.error?.message)
      return NextResponse.json(
        {
          error: daily
            ? `This demo runs on a free AI tier shared by all visitors, and today's allowance has been used up. Please try again in about ${when}.`
            : `The free AI tier is busy. Please try again in about ${when}.`,
        },
        { status: 429 },
      )
    }
    if (!res.ok) {
      // Details (which can include account identifiers) stay in the server log.
      console.error("Groq API error:", res.status, json)
      return NextResponse.json({ error: "The AI service had a problem. Please try again in a moment." }, { status: 502 })
    }

    const choice = json.choices?.[0]
    console.log("Groq usage:", json.usage?.prompt_tokens, "in /", json.usage?.completion_tokens, "out")
    if (choice?.finish_reason === "length") {
      console.warn("Answer cut off at", json.usage?.completion_tokens, "tokens; starts:", String(choice?.message?.content).slice(0, 200))
      return NextResponse.json(
        { error: "The AI's answer was cut off before it finished. Please try again." },
        { status: 502 },
      )
    }
    recordVisitorUse(visitor) // the AI answered, so this used part of the shared daily allowance
    const content: string = choice?.message?.content || ""
    let parsed: unknown
    try {
      parsed = extractJson(content)
    } catch {
      console.warn("Unreadable AI answer; starts:", content.slice(0, 200))
      return NextResponse.json({ error: "The AI returned an unreadable answer. Please try again." }, { status: 502 })
    }
    const analysis: Analysis = { ...normalize(parsed), mode: review ? "review" : "troubleshoot", checks }
    if (review) {
      analysis.risk_level ??= "Moderate"
    } else {
      delete analysis.risk_level
    }
    if (!review && !hasContext) {
      analysis.confidence = Math.min(analysis.confidence, IMAGE_ONLY_MAX_CONFIDENCE)
      if (analysis.assumptions!.length === 0)
        analysis.assumptions = ["No band labels, symptom, or protocol were provided; diagnosis is from the image alone."]
    }
    return NextResponse.json(analysis)
  } catch (error) {
    if ((error as Error)?.name === "TimeoutError") {
      console.warn("Groq timed out after", AI_TIMEOUT_MS, "ms")
      return NextResponse.json({ error: "The AI took too long to answer. Please try again." }, { status: 504 })
    }
    console.error("Analyze error:", error)
    return NextResponse.json({ error: "Failed to analyze protocol. Please try again." }, { status: 500 })
  }
}
