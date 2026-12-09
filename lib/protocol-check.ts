// Deterministic protocol checks. These run in code (not the AI) so numeric
// comparisons are exact and repeatable. Shared by the server (results are also
// given to the AI) and the browser (re-run when a datasheet value is added).

export type CheckStatus = "ok" | "warn" | "error" | "unknown"

export interface CheckItem {
  id: string
  label: string
  status: CheckStatus
  message: string
  source?: string
}

export interface ParsedAntibody {
  line: string
  dilution?: number // denominator: 1:1000 -> 1000
  host?: string // species the antibody was raised in
  against?: string // secondaries: species it recognizes
  detection?: "hrp" | "fluorescent"
}

export interface ParsedProtocol {
  loadUg?: number
  targetKda?: number
  controlKda?: number // loading control / housekeeping protein size
  controlName?: string
  detection?: "hrp" | "fluorescent"
  membrane?: "pvdf" | "nitrocellulose"
  lowFluorescenceMembrane?: boolean
  poreUm?: number
  blockLine?: string
  phosphoTarget?: boolean
  runVolts?: number // electrophoresis (not transfer) voltage
  runCooled?: boolean // true = cooling stated, false = stated as uncooled / room temp, undefined = not said
  lysisLine?: string
  unprobedControl?: string // loading control named in the protocol but never detected by any step
  primaries: ParsedAntibody[]
  secondaries: ParsedAntibody[]
}

// Common loading controls / housekeeping proteins.
const CONTROL_RE =
  /loading control|housekeeping|\bcontrol\b|gapdh|β-?actin|beta-?actin|\bactin\b|α-?tubulin|alpha-?tubulin|β-?tubulin|\btubulin\b|vinculin|histone h3|\bh3\b|\btbp\b|lamin ?b1|\blamin\b|cofilin|hsp90|\bpcna\b|vdac|cox ?iv|total protein stain/i

const CONTROL_NAME_RE = new RegExp(CONTROL_RE.source.replace(/^loading control\|housekeeping\|\\bcontrol\\b\|/, ""), "i")

const SPECIES = ["rabbit", "mouse", "rat", "goat", "donkey", "sheep", "chicken", "horse", "guinea pig", "hamster", "llama", "human"]
const SPECIES_RE = SPECIES.join("|")

function parseDilution(s: string): number | undefined {
  const m = s.match(/\b1\s*:\s*(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?\s*k|\d+)\b/i)
  if (!m) return undefined
  const raw = m[1].replace(/,/g, "").toLowerCase()
  return raw.endsWith("k") ? parseFloat(raw) * 1000 : Number(raw)
}

const fmt = (n: number) => `1:${n.toLocaleString("en-US")}`

/** Pull the facts we can check out of free-text protocol + quick context. */
export function parseProtocol(protocol: string, context = ""): ParsedProtocol {
  const text = `${protocol}\n${context}`
  const lines = text.split(/\n|;(?=\s)/).map((l) => l.trim()).filter(Boolean)
  const lower = text.toLowerCase()

  const out: ParsedProtocol = { primaries: [], secondaries: [] }

  // Protein load: "30 ug per lane", "load 15 µg", "20 μg lysate"
  const load =
    text.match(/(\d+(?:\.\d+)?)\s*(?:µg|μg|ug|mcg)\b[^\n]{0,30}?(?:per\s+(?:lane|well)|\/\s*(?:lane|well)|lysate|protein|total)/i) ||
    text.match(/(?:load(?:ed|ing)?|lysate|protein)[^\n]{0,25}?(\d+(?:\.\d+)?)\s*(?:µg|μg|ug|mcg)\b/i)
  if (load) out.loadUg = Number(load[1])

  // Sizes. Users may name only the loading control and keep the target private,
  // so a size next to a control/housekeeping name is never taken as the target.
  const explicitTarget = /target[^\n;,]{0,40}?(\d+(?:\.\d+)?)(?:\s*\/\s*\d+)?\s*kda/i
  const t = context.match(explicitTarget) || protocol.match(explicitTarget)
  if (t) out.targetKda = Number(t[1])
  for (const [src, isContext] of [[context, true], [protocol, false]] as const) {
    for (const clause of src.split(/[;\n,]/)) {
      const m = clause.match(/(\d+(?:\.\d+)?)(?:\s*\/\s*\d+)?\s*kda/i)
      if (!m) continue
      const ctrl = clause.match(CONTROL_RE)
      if (ctrl) {
        if (out.controlKda === undefined) {
          out.controlKda = Number(m[1])
          out.controlName = clause.match(CONTROL_NAME_RE)?.[0]
        }
      } else if (isContext && out.targetKda === undefined) out.targetKda = Number(m[1])
    }
  }

  if (/\b(irdye|odyssey|li-?cor|near[- ]infrared|800cw|680rd|680lt|alexa ?fluor|fluorescen)/i.test(lower)) out.detection = "fluorescent"
  else if (/\b(hrp|ecl|chemilumin|film)\b/i.test(lower)) out.detection = "hrp"

  if (/\bpvdf\b/i.test(lower)) out.membrane = "pvdf"
  else if (/nitrocellulose/i.test(lower)) out.membrane = "nitrocellulose"
  out.lowFluorescenceMembrane = /low[- ]fluoresc|\bpvdf[- ]?(lf|fl)\b|\b(lf|fl)[- ]pvdf\b|immobilon[- ]fl/i.test(lower)
  const pore = lower.match(/0\.(2|22|45)\s*(?:µm|μm|um|micron)/)
  if (pore) out.poreUm = Number(`0.${pore[1]}`)

  out.blockLine = lines.find((l) => /\bblock/i.test(l))

  // Gel run: voltage and cooling, from run lines that aren't transfer lines.
  const protoLines = protocol.split(/\n/).map((l) => l.trim()).filter(Boolean)
  for (const l of protoLines) {
    if (/transfer|blot(?!ting)\b/i.test(l) || !/\brun\b|sds-?page|electrophor|\bgel\b/i.test(l)) continue
    const v = l.match(/(\d{2,3})\s*v\b/i)
    if (!v) continue
    out.runVolts = Number(v[1])
    if (/\bno (?:cooling|ice)|without (?:cooling|ice)|room temp|\bRT\b/i.test(l)) out.runCooled = false
    else if (/\bice\b|\bcold\b|\bcool|chill|\b4\s*°?\s*c\b/i.test(l)) out.runCooled = true
    break
  }

  out.lysisLine = protoLines.find((l) => /\blys(?:e|is|ate)|\bripa\b|\bnp-?40\b/i.test(l))

  // Loading control named in the protocol itself but never detected by any step.
  const ctrlNames = [...new Set((protocol.match(new RegExp(CONTROL_NAME_RE.source, "gi")) || []).map((s) => s.toLowerCase()))]
    .filter((n) => !/total protein|^h3$|^tbp$/i.test(n))
  for (const n of ctrlNames) {
    const name = n.replace(/[-]/g, "[- ]?")
    const probed = new RegExp(`anti[- ]?(?:beta[- ]?|β[- ]?|alpha[- ]?|α[- ]?)?${name}|${name}[^\\n]{0,40}(?:\\b1\\s*:|antibod|primary|probe|detect|\\bab\\b)|(?:probe|re-?probe|strip|detect)[^\\n]{0,40}${name}`, "i")
    if (!protoLines.some((l) => probed.test(l))) { out.unprobedControl = n.toUpperCase() === "GAPDH" ? "GAPDH" : n; break }
  }
  out.phosphoTarget = /\bphospho|\bp-[A-Z0-9]|\bp[A-Z][A-Za-z0-9]+\s*\((?:ser|thr|tyr)/.test(text)

  for (const line of lines) {
    const saysPrimary = /primar/i.test(line) && !/secondar/i.test(line)
    const isSecondary = !saysPrimary && /secondary|irdye|\bhrp\b|-hrp|conjugat|\b(?:goat|donkey|sheep|horse)\s+anti[- ]/i.test(line)
    const isPrimary = !isSecondary && (/primary|\bmab\b|monoclonal|polyclonal|\bantibod/i.test(line) || new RegExp(`\\b(${SPECIES_RE})\\s+anti[- ]`, "i").test(line))
    if (!isSecondary && !isPrimary) continue

    // A line can hold two antibodies ("... + ..."); check each part.
    for (const part of line.split(/\s\+\s|,\s(?=(?:and\s)?(?:irdye|goat|donkey|rabbit|mouse|rat)\b)|\band\b(?=\s+(?:irdye|goat|donkey|rabbit|mouse|rat)\b)/i)) {
      const dilution = parseDilution(part)
      const pair = part.match(new RegExp(`\\b(${SPECIES_RE})\\s+anti[- ](${SPECIES_RE})\\b`, "i"))
      const ab: ParsedAntibody = { line: part.trim(), dilution }
      if (isSecondary) {
        if (pair) {
          ab.host = pair[1].toLowerCase()
          ab.against = pair[2].toLowerCase()
        } else {
          const against = part.match(new RegExp(`anti[- ](${SPECIES_RE})\\b`, "i"))
          if (against) ab.against = against[1].toLowerCase()
        }
        ab.detection = /irdye|800cw|680|fluor/i.test(part) ? "fluorescent" : /hrp/i.test(part) ? "hrp" : out.detection
        if (dilution || ab.against) out.secondaries.push(ab)
      } else {
        const host = pair?.[1] || part.match(new RegExp(`\\b(${SPECIES_RE})\\b(?=[^\\n]{0,30}(?:anti|mab|monoclonal|polyclonal|primary|igg))`, "i"))?.[1]
        if (host) ab.host = host.toLowerCase()
        // Skip host-only mentions (e.g. "(mouse primary)" in quick context) already covered.
        if (dilution || (ab.host && !out.primaries.some((x) => x.host === ab.host))) out.primaries.push(ab)
      }
    }
  }
  return out
}

export interface DatasheetInfo {
  vendor: string
  product?: string
  url?: string
  low: number // most concentrated recommended dilution (e.g. 1000 for 1:1000)
  high: number // most dilute (equal to low for a single value)
  host?: string // species the primary was raised in, read from the product name
}

/** Run every coded check. Items with nothing to check are left out. */
export function runChecks(p: ParsedProtocol, datasheet?: DatasheetInfo | null): CheckItem[] {
  const items: CheckItem[] = []
  // The datasheet tells us the primary's host species if the protocol didn't.
  if (datasheet?.host) {
    const first = p.primaries.find((a) => a.dilution) || p.primaries[0]
    if (first && !first.host) p = { ...p, primaries: p.primaries.map((a) => (a === first ? { ...a, host: datasheet.host } : a)) }
  }

  // 1. Primary dilution vs datasheet
  const primary = p.primaries.find((a) => a.dilution)
  if (datasheet && primary?.dilution) {
    const d = primary.dilution
    const range = datasheet.low === datasheet.high ? fmt(datasheet.low) : `${fmt(datasheet.low)}–${fmt(datasheet.high)}`
    const src = `${datasheet.vendor} datasheet${datasheet.product ? ` (${datasheet.product})` : ""}`
    if (d < datasheet.low) {
      const x = Math.round((datasheet.low / d) * 10) / 10
      items.push({ id: "primary-dilution", label: "Primary dilution", status: "warn", source: src,
        message: `${fmt(d)} is ${x}× more concentrated than the recommended ${range} for WB. Excess antibody raises background and extra bands.` })
    } else if (d > datasheet.high) {
      const x = Math.round((d / datasheet.high) * 10) / 10
      items.push({ id: "primary-dilution", label: "Primary dilution", status: "warn", source: src,
        message: `${fmt(d)} is ${x}× more dilute than the recommended ${range} for WB. This can give weak or no signal.` })
    } else {
      items.push({ id: "primary-dilution", label: "Primary dilution", status: "ok", source: src,
        message: `${fmt(d)} is within the recommended ${range} for WB.` })
    }
  } else if (primary?.dilution) {
    items.push({ id: "primary-dilution", label: "Primary dilution", status: "unknown",
      message: `${fmt(primary.dilution)} found. The right dilution depends on the antibody; add its datasheet below to check it.` })
  }

  // 2. Secondary dilution by detection type
  for (const s of p.secondaries.filter((a) => a.dilution)) {
    const d = s.dilution!
    const det = s.detection || p.detection
    const name = s.against ? `Secondary (anti-${s.against})` : "Secondary dilution"
    if (det === "fluorescent") {
      items.push(d < 5000
        ? { id: `sec-${s.line}`, label: name, status: "error", source: "LI-COR",
            message: `${fmt(d)} is more concentrated than LI-COR's limit for IRDye secondaries (no stronger than 1:5,000; start at 1:20,000). Expect high background.` }
        : { id: `sec-${s.line}`, label: name, status: "ok", source: "LI-COR",
            message: `${fmt(d)} is within LI-COR's guidance for IRDye secondaries (1:5,000 or more dilute; 1:20,000 is a good start).` })
    } else if (det === "hrp") {
      items.push(d < 1000 || d > 50000
        ? { id: `sec-${s.line}`, label: name, status: "warn", source: "General lab practice",
            message: `${fmt(d)} is unusual for an HRP secondary. Check the secondary's datasheet.` }
        : { id: `sec-${s.line}`, label: name, status: "ok", source: "CST, Thermo Fisher",
            message: `${fmt(d)} is a typical HRP secondary dilution (CST uses 1:2,000; more sensitive ECL substrates need less). Confirm with the datasheet.` })
    } else {
      items.push({ id: `sec-${s.line}`, label: name, status: "unknown",
        message: `${fmt(d)} found, but the detection method (HRP/ECL or fluorescent IRDye) isn't stated, so it can't be checked.` })
    }
  }

  // 3. Host species
  const primaryHosts = [...new Set(p.primaries.map((a) => a.host).filter(Boolean))] as string[]
  const secAgainst = [...new Set(p.secondaries.map((a) => a.against).filter(Boolean))] as string[]
  for (const s of p.secondaries) {
    if (s.host && s.against && s.host === s.against)
      items.push({ id: `host-self-${s.host}`, label: "Secondary host species", status: "error", source: "LabBench expert notes",
        message: `"${s.host} anti-${s.against}" can't work: animals don't make antibodies against their own immunoglobulins. Use a secondary raised in another species.` })
  }
  if (primaryHosts.length && secAgainst.length) {
    for (const h of primaryHosts) {
      if (!secAgainst.includes(h))
        items.push({ id: `host-match-${h}`, label: "Primary ↔ secondary species", status: "error", source: "LabBench expert notes",
          message: `The ${h} primary has no anti-${h} secondary (secondaries found: anti-${secAgainst.join(", anti-")}). The target won't be detected.` })
      else
        items.push({ id: `host-match-${h}`, label: "Primary ↔ secondary species", status: "ok", source: "LabBench expert notes",
          message: `${h[0].toUpperCase() + h.slice(1)} primary is matched by an anti-${h} secondary.` })
      const sameHost = p.secondaries.find((s) => s.host === h && s.against === h)
      if (sameHost) continue
      const clash = p.secondaries.find((s) => s.host === h)
      if (clash && clash.against !== h)
        items.push({ id: `host-clash-${h}`, label: "Secondary host species", status: "warn", source: "LabBench expert notes",
          message: `A secondary is raised in ${h}, the same species as a primary. It may bind that primary directly; prefer a host that isn't used for any primary.` })
    }
  }
  if (primaryHosts.includes("mouse") && primaryHosts.includes("rat"))
    items.push({ id: "mouse-rat", label: "Two-color species pair", status: "warn", source: "LI-COR",
      message: "Mouse and rat primaries on one blot: anti-mouse and anti-rat secondaries cross-react. Avoid this pair if possible." })
  if (p.detection === "fluorescent" && primaryHosts.length > 1) {
    const secHosts = [...new Set(p.secondaries.map((s) => s.host).filter(Boolean))]
    if (secHosts.length > 1)
      items.push({ id: "multiplex-hosts", label: "Two-color secondaries", status: "warn", source: "LI-COR",
        message: `Secondaries come from different hosts (${secHosts.join(", ")}). LI-COR recommends secondaries from the same host species to avoid cross-reactivity.` })
  }

  // 4. Membrane vs target size and detection
  if (p.targetKda === undefined && p.controlKda !== undefined && p.poreUm !== undefined) {
    const name = p.controlName ?? "loading control"
    items.push(p.controlKda < 25 && p.poreUm >= 0.45
      ? { id: "pore-control", label: "Membrane pore size", status: "warn", source: "Abcam, Bio-Rad",
          message: `0.45 µm pores for a ${p.controlKda} kDa ${name}: small proteins can pass through. Use 0.2 µm (or 0.22 µm PVDF).` }
      : { id: "pore-control", label: "Membrane pore size", status: "unknown", source: "Abcam, Bio-Rad",
          message: `${p.poreUm} µm pores suit the ${p.controlKda} kDa ${name}. Target size wasn't given, so it can't be checked: if the target is under 25 kDa, use 0.2 µm.` })
  }
  if (p.targetKda !== undefined && p.poreUm !== undefined) {
    items.push(p.targetKda < 25 && p.poreUm >= 0.45
      ? { id: "pore", label: "Membrane pore size", status: "warn", source: "Abcam, Bio-Rad",
          message: `0.45 µm pores for a ${p.targetKda} kDa target: small proteins can pass through the membrane. Use 0.2 µm (or 0.22 µm PVDF).` }
      : { id: "pore", label: "Membrane pore size", status: "ok", source: "Abcam, Bio-Rad",
          message: `${p.poreUm} µm pores suit a ${p.targetKda} kDa target${p.poreUm >= 0.45 ? " (0.2 µm is only needed below ~25 kDa)" : ""}.` })
  }
  if (p.detection === "fluorescent" && p.membrane === "pvdf" && !p.lowFluorescenceMembrane)
    items.push({ id: "lf-pvdf", label: "Membrane for fluorescence", status: "warn", source: "LI-COR, Bio-Rad",
      message: "Standard PVDF autofluoresces. Use low-fluorescence PVDF for IRDye/fluorescent detection." })

  // 5. Blocking
  if (p.blockLine) {
    const milk = /milk|nfdm/i.test(p.blockLine)
    const bsa = /\bbsa\b/i.test(p.blockLine)
    if (p.detection === "fluorescent" && (milk || bsa))
      items.push({ id: "block-fl", label: "Blocking buffer", status: "warn", source: "LI-COR",
        message: `${milk ? "Milk" : "BSA"} blocking on a fluorescent blot: LI-COR advises avoiding ${milk ? "milk (cross-reacts with anti-goat secondaries)" : "BSA (raises background)"}; use a fluorescence-compatible blocker.` })
    else if (p.phosphoTarget && milk)
      items.push({ id: "block-phospho", label: "Blocking buffer", status: "warn", source: "Thermo Fisher, Mahmood & Yang",
        message: "Milk with a phospho-specific target: milk contains phosphoproteins (casein) that can mask signal. Use 5% BSA." })
  }

  // 6. Gel run temperature
  if (p.runVolts !== undefined && p.runVolts > 150 && p.runCooled !== true)
    items.push({ id: "run-heat", label: "Gel run temperature", status: "warn", source: "Bio-Rad, LabBench expert notes",
      message: `Running at ${p.runVolts} V ${p.runCooled === false ? "at room temperature with no cooling" : "with no cooling stated"} can overheat the gel and give curved (smiling) or distorted bands. Lower to ~100-150 V, or cool the tank (ice pack, cold room, pre-chilled buffer), unless your gel system is rated for fast runs.` })

  // 7. Phospho target without phosphatase inhibitors
  if (p.phosphoTarget && p.lysisLine && !/phosphatase|phosstop|orthovanadate|na3vo4|\bnaf\b|sodium fluoride|glycerophosphate|\bhalt\b/i.test(p.lysisLine))
    items.push({ id: "phosphatase", label: "Phosphatase inhibitors", status: "warn", source: "CST, Abcam",
      message: "Phospho-target, but the lysis step names no phosphatase inhibitors. Phosphorylation can be lost during lysis: add fresh phosphatase (and protease) inhibitors and keep lysates on ice." })

  // 8. Loading control named but never detected
  if (p.unprobedControl)
    items.push({ id: "control-probed", label: "Loading control step", status: "warn", source: "General lab practice",
      message: `The protocol names ${p.unprobedControl} as the loading control, but no step detects it (no antibody, probe or re-probe for it). Add that step, or use a total-protein stain for normalization.` })

  // 9. Protein load vs sourced ranges
  if (p.loadUg !== undefined) {
    const small = p.targetKda !== undefined && p.targetKda < 25
    if (p.loadUg < 20)
      items.push({ id: "load", label: "Protein load", status: "warn", source: "Abcam",
        message: `${p.loadUg} µg is below Abcam's ${small ? "20–40 µg for small proteins" : "minimum of 20 µg"}. Faint bands may be a loading issue. Check it fits your wells.` })
    else if (p.loadUg > 50)
      items.push({ id: "load", label: "Protein load", status: "warn", source: "Abcam, Mahmood & Yang",
        message: `${p.loadUg} µg is above the typical ~20–50 µg. Overloading can distort bands and raise background.` })
    else
      items.push({ id: "load", label: "Protein load", status: "ok", source: "Abcam, Mahmood & Yang",
        message: `${p.loadUg} µg is within the typical 20–50 µg range.` })
  }

  return items
}

/** Compact summary of the checks for the AI prompt. */
export function checksForPrompt(items: CheckItem[]): string {
  const relevant = items.filter((i) => i.status !== "ok")
  // Pore size gets its reason, because the AI otherwise second-guesses 0.45 µm for mid-size targets.
  const passed = [...new Set(items.filter((i) => i.status === "ok").map((i) => (i.id === "pore" ? `${i.label} (${i.message.replace(/\.$/, "")})` : i.label)))]
  const okLine = passed.length
    ? `Verified OK by these checks (correct - do NOT flag them as problems): ${passed.join("; ")}.`
    : ""
  if (!relevant.length)
    return ["Automated protocol checks: no issues found in the values that could be read.", okLine].filter(Boolean).join("\n")
  return (
    "Automated protocol checks (exact, computed in code - treat as facts, include them in your answer):\n" +
    relevant.map((i) => `- [${i.status.toUpperCase()}] ${i.label}: ${i.message}`).join("\n") +
    (okLine ? "\n" + okLine : "")
  )
}

// ---- Loading follow-up -------------------------------------------------------

export interface GelPreset {
  id: string
  label: string
  wellUl: number
  source: string
}

// Maximum sample volumes from manufacturers' product listings.
export const GEL_PRESETS: GelPreset[] = [
  { id: "bio-10-30", label: "Bio-Rad Mini-PROTEAN TGX, 10-well (30 µL)", wellUl: 30, source: "Bio-Rad" },
  { id: "bio-10-50", label: "Bio-Rad Mini-PROTEAN TGX, 10-well (50 µL)", wellUl: 50, source: "Bio-Rad" },
  { id: "bio-12", label: "Bio-Rad Mini-PROTEAN TGX, 12-well", wellUl: 20, source: "Bio-Rad" },
  { id: "bio-15", label: "Bio-Rad Mini-PROTEAN TGX, 15-well", wellUl: 15, source: "Bio-Rad" },
  { id: "nu-10-1.0", label: "Invitrogen NuPAGE 1.0 mm, 10-well", wellUl: 25, source: "Thermo Fisher" },
  { id: "nu-12-1.0", label: "Invitrogen NuPAGE 1.0 mm, 12-well", wellUl: 20, source: "Thermo Fisher" },
  { id: "nu-15-1.0", label: "Invitrogen NuPAGE 1.0 mm, 15-well", wellUl: 15, source: "Thermo Fisher" },
  { id: "nu-10-1.5", label: "Invitrogen NuPAGE 1.5 mm, 10-well", wellUl: 37, source: "Thermo Fisher" },
  { id: "nu-15-1.5", label: "Invitrogen NuPAGE 1.5 mm, 15-well", wellUl: 25, source: "Thermo Fisher" },
  { id: "bolt-10", label: "Invitrogen Bolt WedgeWell 1.0 mm, 10-well", wellUl: 60, source: "Thermo Fisher" },
  { id: "bolt-12", label: "Invitrogen Bolt WedgeWell 1.0 mm, 12-well", wellUl: 45, source: "Thermo Fisher" },
  { id: "bolt-15", label: "Invitrogen Bolt WedgeWell 1.0 mm, 15-well", wellUl: 35, source: "Thermo Fisher" },
  { id: "bolt-17", label: "Invitrogen Bolt WedgeWell 1.0 mm, 17-well", wellUl: 30, source: "Thermo Fisher" },
]

export interface LoadingResult {
  maxUg: number
  lysateUl: number // lysate volume for the target load
  bufferUl: number
  totalUl: number
  fits: boolean
}

/**
 * bufferX: loading buffer strength (2, 4, 6). With 4x buffer, lysate is 3/4 of the
 * loaded volume, so lysate volume = 3 x buffer volume.
 */
export function loadingCalc(wellUl: number, concUgPerUl: number, bufferX: number, targetUg: number): LoadingResult {
  const lysateFraction = (bufferX - 1) / bufferX
  const maxUg = wellUl * lysateFraction * concUgPerUl
  const lysateUl = targetUg / concUgPerUl
  const bufferUl = lysateUl / (bufferX - 1)
  const r = (n: number) => Math.round(n * 10) / 10
  return { maxUg: r(maxUg), lysateUl: r(lysateUl), bufferUl: r(bufferUl), totalUl: r(lysateUl + bufferUl), fits: lysateUl + bufferUl <= wellUl }
}
