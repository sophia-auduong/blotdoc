import type { Analysis } from "./types"

// Saved results for simulated blots, shown without calling the AI (instant, uses no quota).
// Each analysis is BlotDoc's actual answer for that image (run 2026-12-10, symptom "Curved (smiling) bands").
export interface Example {
  id: string
  title: string
  image: string
  analysis: Analysis
}

export const EXAMPLES: Example[] = [
  {
    id: "smiling-bands",
    title: "Simulated blot: smiling bands",
    image: "/examples/smiling-bands-synthetic.png",
    analysis: {
      mode: "troubleshoot",
      example: true,
      issues: ["Smiling Bands"],
      failure_category: "Smiling Bands",
      confidence: 0.8,
      visual_diagnosis: {
        summary: "Bands curve upward at the edges (U-shape) across all lanes; background is clean, no extra bands or smears.",
        observations: [
          { label: "Band shape", value: "Consistent U/V-shaped curvature in every lane" },
          { label: "Background", value: "Clean, light; no haze or nonspecific bands" },
          { label: "Lane intensity", value: "Roughly even across lanes; no obvious loading gradient" },
        ],
      },
      root_causes: [
        { issue: "Smiling Bands", title: "(Run) Gel overheating / running too fast", detail: "Excess voltage or heat causes edge bands to migrate faster, producing the smile.", likelihood: "High" },
        { issue: "Smiling Bands", title: "(Sample prep & loading) Overfilled wells or excess loading dye", detail: "Overloaded wells or high dye concentration can distort migration and accentuate curvature.", likelihood: "Medium" },
        { issue: "Smiling Bands", title: "(Run) Inadequate cooling during electrophoresis", detail: "Lack of ice/4 C cooling lets the gel warm, worsening the smile.", likelihood: "Medium" },
      ],
      checklist: [
        { id: "step-1", text: "Lower the running voltage", hint: "Reduce V; keep gel cold" },
        { id: "step-2", text: "Pre-cool reagents and run on ice", hint: "4 C buffer, ice pack" },
        { id: "step-3", text: "Check loading-dye concentration and well fill", hint: "Avoid overfilling wells" },
        { id: "step-4", text: "Verify with a fresh run before transfer", hint: "Confirm straight bands first" },
      ],
      sop_changes: [
        { original: "Not stated", revised: "Run at lower voltage with active cooling (ice/4 C)", why: "Smiling indicates gel overheating" },
        { original: "Not stated", revised: "Pre-cool sample buffer and gel to 4 C before loading", why: "Reduces thermal gradient" },
        { original: "Not stated", revised: "Load minimal volume; avoid overfilling wells", why: "Prevents dye-driven distortion" },
      ],
      revised_protocol_step:
        "1. Run at lower voltage with active cooling (ice/4 C)\n2. Pre-cool sample buffer and gel to 4 C before loading\n3. Load minimal volume; avoid overfilling wells",
      citation: "",
      assumptions: [
        "No protocol provided; assumed standard SDS-PAGE wet run",
        "No image source specified; assumed direct membrane/film image",
        "Target and loading control identities not provided",
      ],
      loading_concern: "none",
    },
  },
]
