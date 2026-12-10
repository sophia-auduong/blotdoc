import type { CheckItem } from "./protocol-check"

export type Likelihood = "High" | "Medium" | "Low"

export interface Observation {
  label: string
  value: string
}

export interface RootCause {
  title: string
  detail: string
  likelihood: Likelihood
  issue?: string // which issue this cause explains (multi-issue diagnoses)
}

export interface ChecklistItem {
  id: string
  text: string
  hint: string
}

export type ImageSource = "" | "original" | "screen" | "film"

export interface QuickContext {
  bandInfo: string // which band is which + expected kDa
  symptom: string // what looks wrong, in a few words
  imageSource: ImageSource
  expectedDiff?: boolean // lane-to-lane target differences are intended (e.g. treatment changes expression)
}

export type Mode = "troubleshoot" | "review"
export type RiskLevel = "Low" | "Moderate" | "High"

// Longest protocol text sent to the AI. Measured against Groq's free tier (7,000 input
// tokens per request): the prompt uses ~5,150 with a protocol, an image ~1,800, and
// protocol text ~1 token per 3.5 characters.
export const MAX_PROTOCOL_CHARS = 5000
export const MAX_PROTOCOL_CHARS_WITH_IMAGE = 1500

// Longest band info / symptom text (each).
export const MAX_CONTEXT_CHARS = 300

export const protocolLimit = (hasImage: boolean) => (hasImage ? MAX_PROTOCOL_CHARS_WITH_IMAGE : MAX_PROTOCOL_CHARS)

export interface Analysis {
  mode?: Mode
  checks?: CheckItem[] // coded protocol checks (see lib/protocol-check.ts)
  loading_concern?: "too_little" | "too_much" | "none"
  suggested_load_ug?: number
  risk_level?: RiskLevel // review mode only
  assumptions?: string[] // what the AI had to assume because context was missing
  issues?: string[] // troubleshoot: every issue found, most important first (max 3)
  failure_category: string // headline; for several issues, "A + B"
  confidence: number // 0–1
  visual_diagnosis: { summary: string; observations: Observation[] }
  root_causes: RootCause[]
  checklist: ChecklistItem[]
  revised_protocol_step: string // plain text of the revised steps (for copying)
  sop_changes?: SopChange[] // original step vs revised step, with the reason
  citation: string
  demo?: boolean // true when served without a live AI key
  example?: boolean // a saved example result (simulated blot), not the user's own
}

export interface SopChange {
  original: string
  revised: string
  why: string
}

export interface HistoryEntry {
  at: string
  category: string
  id?: string // entries with an id have a saved result (and maybe a thumbnail)
  mode?: Mode
  thumb?: string // small JPEG data URL of the uploaded blot
  headline?: string // top cause or main risk
  analysis?: Analysis
  submitted?: { protocol: string; context: string }
}
