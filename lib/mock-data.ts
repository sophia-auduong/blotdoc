import type { Analysis } from "./types"

export const MOCK_ANALYSIS: Analysis = {
  failure_category: "High Background",
  confidence: 0.87,
  visual_diagnosis: {
    summary:
      "The membrane shows a uniform dark haze across all lanes with the target band at ~45 kDa barely distinguishable from the surrounding signal. The pattern points to a blocking or antibody-concentration problem rather than a transfer failure.",
    observations: [
      { label: "Background", value: "Uniform, dark across entire membrane" },
      { label: "Target band", value: "Present at ~45 kDa, low contrast" },
      { label: "Ladder", value: "Transferred evenly; transfer looks OK" },
      { label: "Lane edges", value: "No smiling or distortion" },
    ],
  },
  root_causes: [
    {
      title: "Primary antibody too concentrated",
      detail: "1:200 is well above the typical datasheet range; excess antibody binds nonspecifically.",
      likelihood: "High",
    },
    {
      title: "Insufficient washing",
      detail: "Only one short TBST wash after secondary; the sources call for 3 × 5 min.",
      likelihood: "High",
    },
    {
      title: "Blocking too short or too weak",
      detail: "30 min in 1% milk leaves free membrane sites; standard is 5% milk or BSA for 1 h.",
      likelihood: "Medium",
    },
    {
      title: "Over-exposure",
      detail: "A 5-minute first exposure saturates ECL; start near 10 s and step up.",
      likelihood: "Low",
    },
  ],
  checklist: [
    { id: "step-1", text: "Titrate primary antibody (try 1:1000 and 1:2000)", hint: "Use the dilution on the antibody datasheet as the midpoint." },
    { id: "step-2", text: "Wash 3 × 5 min in TBST after primary and after secondary", hint: "Use enough volume to fully cover the membrane, with agitation." },
    { id: "step-3", text: "Block 1 h at room temperature in 5% milk/TBST", hint: "Switch to 5% BSA for phospho-specific antibodies." },
    { id: "step-4", text: "Make fresh TBST with high-purity Tween-20", hint: "Old detergent can carry peroxides that raise HRP background." },
    { id: "step-5", text: "Start ECL exposure at ~10 s", hint: "Signal is strongest right after substrate is added." },
  ],
  revised_protocol_step: `BLOCKING & ANTIBODY INCUBATION (revised)
1. Block membrane in 25 mL 5% nonfat milk in 1X TBST, 1 h, RT, gentle agitation.
2. Wash 3 × 5 min in 15 mL TBST.
3. Incubate primary antibody at datasheet dilution (start 1:1000) in 10 mL 5% BSA/TBST, overnight, 4 °C, gentle agitation.
4. Wash 3 × 5 min in 15 mL TBST.
5. Incubate HRP secondary 1:2000 in blocking buffer, 1 h, RT.
6. Wash 3 × 5 min in 15 mL TBST.
7. Apply ECL 1 min, drain excess (do not let membrane dry), first exposure ~10 s.`,
  citation: "Cell Signaling Technology Western Blotting Protocol; Mahmood & Yang (2012)",
  demo: true,
}
