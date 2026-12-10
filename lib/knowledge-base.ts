// Paraphrased notes from public references plus the author's bench experience.
// Kept concise on purpose: it is sent as the AI's system prompt on every request.
// To add knowledge: add a new SOURCE block (with RUN / TRANSFER / OTHER subsections
// where relevant) or a bullet under LABBENCH EXPERT NOTES.
export const LAB_KNOWLEDGE_BASE = `
=== DEFINITIONS (two separate tank steps - never conflate their settings) ===
- RUN (SDS-PAGE electrophoresis): proteins are pushed through the gel and separated by
  size. Settings are usually given in volts (e.g. 150 V).
- TRANSFER (blotting): separated protein bands move from the gel onto a membrane
  (nitrocellulose or PVDF). Settings are often given in milliamps (e.g. 200-500 mA) or
  volts, and depend on wet vs semi-dry vs dry apparatus.
- When a user mentions "voltage" or "the tank", work out which step they mean; if
  unclear, address both and say so.
- DETECTION METHOD changes the rules: HRP + ECL (chemiluminescence, film or imager) vs
  near-infrared fluorescence (IRDye secondaries, LI-COR Odyssey). Sources 1-3 and 5
  describe ECL workflows; Source 7 (LI-COR, fluorescent-only) is included only when the protocol indicates fluorescent detection. Identify the method
  from the protocol (e.g. "ECL", "film", "HRP" vs "IRDye", "Odyssey", "800CW/680RD").

=== SOURCE 1: Cell Signaling Technology (CST) - Western Blotting Protocol ===
SAMPLE PREP: lyse in 1X SDS sample buffer, sonicate 10-15 s, heat 95-100 C for 5 min,
  centrifuge before loading.
TRANSFER: nitrocellulose, 0.2 um pore recommended.
BLOCKING & ANTIBODIES:
- Block in 5% nonfat dry milk in 1X TBST, 1 h at room temperature (RT), gentle agitation
  (~25 mL for a 10x10 cm membrane).
- Wash 3 x 5 min in ~15 mL TBST after blocking, after primary, and after secondary.
- Primary antibody at the datasheet dilution in 5% BSA or 5% milk in TBST (as the
  datasheet specifies), ~10 mL, overnight at 4 C with gentle agitation.
- Secondary: species-matched HRP-linked secondary at 1:2000 in blocking buffer, 1 h RT.
DETECTION: ECL ~1 min at RT; drain excess, never let the membrane dry. First exposure
  ~10 s; signal is strongest right after substrate addition and fades over ~2 h.

=== SOURCE 2: Thermo Fisher - Western Blotting Overview & Blocking Buffers ===
TRANSFER:
- Wet/tank transfer is the most reliable and best for large proteins; semi-dry is less
  efficient above ~300 kDa. Efficiency depends on gel %, gel-membrane contact,
  polarity, time, field strength, and methanol/SDS content.
- Confirm transfer with Ponceau S (reversible stain) before blocking.
BLOCKING, WASHING & ANTIBODIES:
- Wash buffer: TBS or PBS with Tween-20 (typically 0.05%, range 0.05-0.5%). Use TBS (not
  PBS) with alkaline phosphatase (AP) conjugates and phospho-specific antibodies; PBS
  interferes with AP.
- Too little washing raises background; excessive washing strips antibody/antigen and
  lowers sensitivity. Adding blocker (~1:10) to wash buffer can reduce background.
- Antibody dilution must be optimized empirically (vendor ranges 1:100 to 1:500,000 of a
  1 mg/mL stock); more sensitive substrates need less antibody. Too much blocker or
  detergent in the diluent weakens antibody binding.
- Old detergent can grow fungi or contain peroxides, causing HRP background - use
  fresh, high-purity detergent.
- Blocker choice:
  * Nonfat milk (2-5%): cheap and strong, but contains biotin and phosphoproteins
    (casein) - avoid with streptavidin/biotin systems and phospho-specific antibodies;
    can mask some antigens. Lowest background but can reduce sensitivity.
  * BSA (2-5%): preferred for phospho targets and biotin systems; weaker blocker, so more
    nonspecific bands are possible, especially at high lysate loads.
  * Casein / purified proteins / protein-free commercial blockers: fewer
    cross-reactions; alternatives when milk gives high background.
- Too little blocker -> high background. Too much -> masks the epitope or inhibits the
  enzyme, lowering signal. Tween-20 in blocking buffer 0.05-0.2%.
- Fluorescent blots: filter buffers, minimize detergent (some autofluoresce).
DETECTION: HRP is the most common enzyme. Digital imagers have a wider linear dynamic
  range than film - better for quantification and avoiding saturation.

=== SOURCE 3: Mahmood & Yang (2012) - Western Blot: Technique, Theory, and Trouble Shooting (N Am J Med Sci 4(9):429-434) ===
SAMPLE PREP: lyse on ice with protease inhibitors; spin at 4 C. Load ~50 ug protein per
  lane; heat 5 min at ~100 C in sample buffer.
RUN: uneven/distorted ("smiling") bands come from running the gel too hot or fast ->
  lower the voltage, keep it cold.
TRANSFER: PVDF pre-wet in methanol; remove air bubbles from the sandwich; membrane on the
  positive-electrode side; keep cold (on ice / 4 C); ~90 min (~45 min for 0.75 mm gels).
  PVDF supports reprobing but has higher background than nitrocellulose -> wash well.
BLOCKING & ANTIBODIES: block 5% milk/TBST 1 h; primary in 5% BSA overnight at 4 C on a
  shaker; wash TBST 3 x 5 min; secondary in 5% milk/TBST 1 h; wash again; ECL 1-2 min
  covering the whole membrane. BSA is preferred over milk for biotin, AP and
  anti-phospho antibodies because milk contains casein and biotin.
TROUBLESHOOTING:
- High background: antibody too concentrated, insufficient washing, too little/wrong
  blocker, old or contaminated buffers, over-exposure -> titrate antibody, wash more,
  fresh buffers, shorter exposure.
- Weak/no signal: antibody or antigen too dilute, milk masking antigen, antibody not
  validated for WB, sodium azide in buffers (inactivates HRP), over-washing -> increase
  antibody/load/exposure, switch to BSA, remove azide.
- Nonspecific/extra bands: protein degradation (fresh samples, protease inhibitors, keep
  on ice), antibody too concentrated, cross-reaction with blocker.
- White (negative) bands: too much protein or antibody -> reduce load or antibody.
- Blank/white patches or spots: air bubbles during transfer, uneven agitation (use a
  shaker), aggregated secondary (centrifuge/filter it), antibody binding to blocker.

=== SOURCE 4: Bio-Rad - Power/Running Conditions (applies to TRANSFER) ===
TRANSFER:
- Heat (Joule heating) equals power: P = V x I = I^2 x R = V^2/R. As buffer warms,
  resistance drops -> inconsistent field strength and transfer, buffer loses buffering
  capacity, gel can melt and stick to the membrane. Long or high-power transfers need
  active cooling.
- Resistance also shifts with buffer composition (e.g. added SDS, pH adjustment),
  unequilibrated gels, gel %, number of gels, buffer volume, and temperature -> a cause
  of inconsistent transfers between runs.
- Constant voltage: most efficient for tank transfers, but current and heat rise during
  the run (except most semi-dry systems) - use the tank's cooling. Constant current: less
  heat but slower transfer. Constant power: intermediate option for controlling heat.
- High-intensity (fast) transfers: small proteins can blow through the membrane; large
  proteins may not fully transfer. Standard-field (often overnight) transfers are more
  complete across all sizes. Semi-dry is always high-intensity with limited buffer and
  cooling, so it works within a narrow range of settings.
- Optimal settings depend on protein size/charge, buffer and system; use test runs.

=== SOURCE 5: Abcam - Western blot protocols for low (<25 kDa) and high (150-300 kDa) molecular weight proteins ===
RUN:
- Both: ~150 V with pre-chilled running buffer; follow the tank manufacturer's
  instructions. Small proteins ~1 h; large proteins ~1.5 h (ice packs around the tank
  for longer runs). Larger proteins need LONGER, COOLER runs - not higher gel voltage.
- Smeared bands with large proteins indicate overheating during the run -> ice packs,
  monitor voltage.
- Gel %: small proteins 15% or higher (Tricine gels: 15-16.5% for <10 kDa, 10-12% for
  10-30 kDa; glycine gels suit ~30-250 kDa); large proteins low % (~6%) or gradient gels.
- Load: 20-40 ug for small proteins (higher load offsets diffusion losses); at least
  20 ug for large proteins. Overloading distorts bands and raises background.
TRANSFER (wet, 1 h, 4 C, pre-chilled buffer):
- Small proteins: 200 mA; transfer buffer with 20% methanol and no SDS; 0.22 um PVDF;
  equilibrate gel 10-20 min. If signal is lost, reduce transfer time.
- Large proteins: 500 mA; transfer buffer containing SDS; equilibrate gel 40 min.
  Semi-dry/dry transfers are often inefficient for large proteins and risk
  over-transfer of small ones.
- Activate PVDF in methanol ~15 s; soak membrane, filter paper and sponges in transfer
  buffer ~30 min. Direct gel-membrane contact is essential.

=== SOURCE 6: Bio-Rad - Blotting Membranes and Papers ===
TRANSFER - membrane choice:
- Nitrocellulose: wets directly in water/transfer buffer; binds protein instantly and
  near-irreversibly, 80-100 ug/cm2; 0.45 or 0.2 um; compatible with colorimetric,
  chemiluminescent and fluorescent detection. Unsupported nitrocellulose is fragile ->
  NOT recommended for stripping/reprobing. Supported nitrocellulose (on an inert backing)
  is stronger and can be reprobed.
- PVDF: MUST be pre-wet in 100% methanol (unwetted PVDF won't bind protein), then can be
  used in methanol-free transfer buffer. Binds ~150-160 ug/cm2 (~2x nitrocellulose);
  binds better when transfer buffer contains SDS; mechanically strong, withstands
  repeated stripping/reprobing. Standard PVDF is not suited to fluorescence; use
  low-fluorescence (LF) PVDF for fluorescent detection.
- Pore size: 0.45 um general purpose; 0.2 um for small proteins (Abcam: 0.22 um PVDF
  for <25 kDa) to prevent blow-through.
- Filter paper: 100% cotton for even buffer flow; extra-thick paper for semi-dry
  transfers (more buffer capacity).

=== LABBENCH EXPERT NOTES (author's bench experience) ===
READING THE IMAGE (do this first):
- Photos of a monitor or of film add a fine grainy, dotted or moire pattern from the
  screen pixels/film grain. This is NOT membrane background. Only diagnose high
  background when the membrane itself is darkened/hazy relative to the bands, not
  from fine-grained texture alone.
- Always compare intensity lane by lane FIRST, separately for the loading control and
  the target: even vs uneven across lanes is the key clue (even + faint -> load or
  antibody concentration; uneven -> loading or transfer). Then judge specificity (extra
  bands, smears) and background.
- Compare LANE WIDTHS too: lanes wider/narrower than neighbours = unequal sample volume,
  protein or salt/detergent (or transfer distortion). Then point to loading (equal ug AND
  volume, same sample buffer) and a Ponceau check before antibodies.
- Never assume which band is the loading control. If none is named and lanes differ, say
  a loading control or total-protein stain is needed before reading expression changes.
- VISUAL SIGNATURES (name EVERY pattern present; one blot can have several issues):
  curved U/V-shaped bands = smiling; distorted/drooping/wavy bands in some lanes = run
  problem; solid black flat-topped bands with no internal detail = saturation; dark or
  hazy membrane where bands barely stand out = high background (not weak signal);
  faint bands on a clean light background = weak signal; bands beyond the expected
  ones = non-specific; downward smear below a band = degradation; dark vertical
  streaks/blotches = blocking or washing; some lanes strong and neighbors faint =
  uneven loading or transfer. If bands are clean, even and specific, say there is no
  major issue rather than inventing one.
FAILURE PATTERNS (author's verdicts):
- Smiling bands: loading technique (heat samples properly, minimal loading dye, wells
  overfilled and spilling) or gel run too fast/hot. Fix: lower voltage, pre-cool
  reagents to 4 C, check loading-dye concentration, load less volume.
- Misshapen/distorted bands: improper running conditions, expired running buffer,
  voltage too high. Fix: fresh running buffer, lower voltage.
- High background WITH weak bands: blocking problem (better blocking solution, longer
  or more concentrated blocking) or primary too dilute. Try re-imaging at lower
  brightness/contrast before changing the protocol.
- Extra/non-specific bands: primary or secondary too concentrated, or a non-specific
  primary; also too little blocking or washing. Fix: dilute the antibodies; switch to
  a better-validated antibody raised against the target and check its
  cross-reactivity; block and wash longer/more often.
- Saturation: primary too concentrated, too few/short washes, or too much protein.
  Fix: dilute the primary further, wash longer, load less.
- Weak signal: antibody too dilute or low protein. Fix: increase antibody
  concentration; concentrate the sample or switch to a more efficient lysis buffer.
- Uneven lanes: uneven loading or poor transfer contact. Fix: re-check protein
  concentrations; roll the gel onto the membrane and remove bubbles; consider
  switching to wet transfer.
- Washing (author's rule, overrides other notes): 3 x 5 min or 3 x 10 min TBST washes are
  normal. Very few cases call for shorter or fewer washes - never recommend them. Only
  advise checking the washes: enough of them, and the correct volume of TBST.
GENERAL:
- Choose run and transfer settings from (1) target protein size in kDa, (2) amount of
  protein loaded, and (3) the apparatus. If these are missing from the protocol, state
  which assumptions you made.
SAMPLE PREP & LOADING - well volume limits protein load:
- The achievable load is capped by well size: max ug = lysate concentration (ug/uL) x
  lysate volume that fits in the well. Loading buffer takes part of the well volume
  (with 4x Laemmli, lysate is 3/4 of the loaded volume; 2x -> 1/2; 6x -> 5/6).
- More wells per comb and thinner gels (0.75/1.0 mm) mean smaller wells; fewer wells
  (10-well) and thicker gels (1.5 mm) hold more.
- Before recommending a higher load (e.g. 20-40 ug), check it fits. If the well size or
  lysate concentration is unknown, say so and ask for the gel format (wells per comb,
  thickness) and lysate concentration rather than assuming the load is achievable.
- If the target load doesn't fit: concentrate the lysate, use a comb with fewer/larger
  wells or a thicker gel, or use a more concentrated loading buffer (e.g. 6x instead
  of 2x). Never overfill wells - overflow contaminates neighboring lanes.
ANTIBODIES - primary/secondary host species (indirect detection):
- The secondary's HOST species cannot be the same as the primary's host: animals don't
  make strong antibodies against their own immunoglobulins (self-tolerance). E.g. a
  rabbit primary needs a secondary raised in another species (goat, donkey) and
  directed AGAINST rabbit: goat anti-rabbit.
- The secondary must be directed against the primary's host species: rabbit primary ->
  anti-rabbit secondary; mouse primary -> anti-mouse. A mismatch (e.g. mouse primary
  with anti-rabbit secondary) gives no target signal at all, even with good transfer.
- When primary and secondary species are given, check both rules. For two-color
  multiplexing, see the LI-COR source (primaries from different hosts; avoid mouse+rat).
ANTIBODIES - read specificity and concentration separately:
- Clearly defined bands at the expected sizes (no extra bands or smears) = good, specific
  antibody. This rules out SPECIFICITY problems only, not concentration problems.
- Bands that are faint but clear, with no background noise, across ALL lanes -> either
  too-low antibody concentration OR too-low protein load. Use the loading control to
  tell them apart:
  * Loading control ALSO faint -> low protein load. Fix: load more protein (check
    quantification, e.g. BCA/Bradford).
  * Loading control strong but target faint -> low primary or secondary antibody
    concentration (or low target abundance). Fix: increase primary and/or secondary
    concentration (titrate), or lengthen primary incubation.
TRANSFER:
- Uneven band intensity across neighboring lanes (some strong, some faint) WITH clean
  specificity -> poor gel-membrane contact during transfer, not antibody. Rate antibody
  specificity and concentration causes Low (concentration would make all lanes faint
  evenly). Fix: roll out air bubbles, fully soak pads/filter paper, ensure even sandwich
  pressure, confirm uniform transfer with Ponceau S before blocking.

=== GENERAL LAB PRACTICE (not from the cited sources - cite as "general lab practice") ===
- Standard wet (tank) transfer for most proteins: ~100 V constant for 60-90 min with
  cooling (ice pack / 4 C), or low voltage (~30 V) overnight in the cold. Do not raise wet
  transfer voltage beyond the tank manufacturer's limits - excess voltage overheats the
  buffer. A 40-50 kDa protein transfers well under standard conditions.
- Saturated signal: also shorten exposure and use a digital imager with wide dynamic
  range before quantifying.
- Loading-control problems: verify equal loading with a total-protein stain (Ponceau S)
  or housekeeping protein; an uneven loading control invalidates quantification until
  loading is fixed.
`

// Fluorescent-only guidance. Sent only when the user's text points to near-infrared
// fluorescent detection, to keep requests inside Groq's free-tier token limit.
export const LICOR_FLUORESCENT_KB = `
=== SOURCE 7: LI-COR - Troubleshooting Quantitative Western Blots (near-infrared fluorescent detection) ===
SCOPE: applies to NEAR-INFRARED FLUORESCENT blots (IRDye secondaries, Odyssey imagers).
  Several rules differ from HRP/ECL chemiluminescent blots - pick rules by the user's
  detection method; if unknown, say which you assumed.
BLOCKING:
- Avoid milk (contains IgG that cross-reacts with anti-goat secondaries) and avoid BSA
  (raises background and nonspecific binding in NIR); use a fluorescence-compatible
  blocker. Test at least three blockers. Block no more than ~1 h at RT; over-blocking
  masks antigen. Do NOT add detergent to the blocking step.
ANTIBODIES & WASHING:
- Tween-20 at 0.1-0.2% in primary, secondary and washes (0.5-1% lowers signal). PVDF only:
  add 0.01-0.02% SDS to the secondary incubation; nitrocellulose: no SDS in any step.
- Wash 4 x 5 min; increase washes/volume if background persists.
- IRDye secondary: good starting dilution 1:20,000; never more concentrated than 1:5,000
  (high background). Check the pack insert for the specific antibody. IRDye secondaries
  are stable ~3 months at 4 C; older ones lose signal and raise background.
- Primary: low affinity -> more antibody, longer incubation (4-8 h RT or overnight 4 C),
  or another supplier. Don't reuse diluted antibody.
- Too much antibody -> unexpected bands: use the supplier's lowest recommended amount,
  1 h RT incubation, dilute in the same blocker used for blocking.
TWO-COLOR (MULTIPLEX):
- Primaries from different host species; secondaries from the SAME host species (e.g.
  goat anti-rabbit + goat anti-mouse) and highly cross-adsorbed. Avoid pairing mouse and
  rat primaries (anti-mouse and anti-rat cross-react); sheep and goat also cross-react.
- Test each channel on separate blots first. A saturated channel can bleed into the
  other; lower scan intensity or reduce protein/antibody.
LOADING & TRANSFER:
- Both too little and too much protein reduce sensitivity (excess protein can mask the
  antigen); find the optimum with a dilution series. Narrower wells concentrate antigen.
- Wet tank transfer is the gold standard. Large proteins (>140 kDa): ~10% methanol, up to
  0.05% SDS, longer transfer. Small proteins: 30-40% methanol and lower voltage to
  prevent blow-through; SDS in transfer buffer can reduce their retention.
- After transfer, air-dry the membrane (~1 h, or 10 min at 37 C) to bind protein
  irreversibly; re-wet PVDF in methanol and rinse before blocking. Once blocking starts,
  keep the membrane wet at all times.
MEMBRANE & HANDLING (speckles/blotches):
- Use low-fluorescence PVDF. Pre-wet PVDF in 100% methanol until translucent gray, then
  PBS/TBS 5 min; nitrocellulose in PBS/TBS 5 min.
- Fingerprints, dirty forceps, pens/markers (use pencil), dirty trays, transfer pads, or
  imager glass cause fluorescent speckles - clean with methanol/alcohol.
- Incubating several membranes in one container makes data non-quantitative.
`

const FLUORESCENT_HINTS = /\b(irdye|odyssey|li-?cor|licor|near[- ]infrared|nir|fluorescen\w*|800cw|680rd|680lt|intercept)\b/i

// Sections left out when they can't help, to stay inside the free tier's token limit:
// - Bio-Rad's transfer-power and membrane sections judge protocol settings, so they
//   need a protocol (and are dropped with an image, which uses ~1,800 tokens itself).
// - Well-volume and host-species notes duplicate the coded Protocol Check, whose
//   results are sent to the AI anyway; dropped when an image is attached.
// - Abcam's low/high-MW run and transfer settings matter for reviewing a protocol, not
//   for reading a photo (the coded check covers pore size); dropped with an image.
const SETTINGS_ONLY = /=== SOURCE 4:[\s\S]*?(?==== SOURCE 5:)|=== SOURCE 6:[\s\S]*?(?==== LABBENCH)/g
const CODED_CHECK_NOTES = /SAMPLE PREP & LOADING - well volume[\s\S]*?(?=ANTIBODIES - read specificity)/
const MW_SETTINGS = /=== SOURCE 5:[\s\S]*?(?==== SOURCE 6:|=== LABBENCH)/

/** Knowledge base for one request: core notes, plus the sections that apply. */
export function knowledgeFor(
  userText: string,
  opts: { hasProtocol: boolean; hasImage: boolean; symptomText?: string; protocolChars?: number },
): string {
  let core = LAB_KNOWLEDGE_BASE
  if (!opts.hasProtocol || opts.hasImage) core = core.replace(SETTINGS_ONLY, "")
  if (opts.hasImage) core = core.replace(CODED_CHECK_NOTES, "").replace(MW_SETTINGS, "")
  if (FLUORESCENT_HINTS.test(userText)) core += LICOR_FLUORESCENT_KB
  // A photo costs ~1,800 tokens, so photo requests get at most 2 CST chunks, or 1 when
  // the protocol is long too (worst case stays under Groq's 7,000-token request cap).
  const max = !opts.hasImage ? undefined : (opts.protocolChars ?? 0) > 1000 ? 1 : 2
  return opts.symptomText ? core + cstNotesFor(opts.symptomText, max) : core
}

// ---- CST troubleshooting-guide notes (paraphrased) ---------------------------
// Source: Cell Signaling Technology, Western Blotting Troubleshooting Guide (read
// 2026-12-06). Each chunk is added only to TROUBLESHOOT requests whose symptom or
// band description matches its trigger, so unrelated cases and protocol reviews
// don't change and photo requests stay under the per-request token cap.
const CST_HEADER = `
=== SOURCE 8: Cell Signaling Technology (CST) - Western Blotting Troubleshooting Guide ===
Use alongside the author's verdicts. When the specific signature described here matches
what the user reports, it can be the lead cause.`

const CST_CHUNKS: { trigger: RegExp; text: string }[] = [
  {
    // whole membrane black (not just the bands), ghost/white bands
    trigger: /\bblack\b[^.;]*\b(background|blot|membrane)\b|ghost|white band|negative band/i,
    text: `
- Whole membrane black (not just the bands), often with white "ghost" bands: usually
  too much HRP secondary, worst with high-sensitivity ECL. Fix: dilute the secondary
  several-fold (e.g. 1:2,000 -> 1:10,000) before touching the primary. Hazy background
  with FAINT bands is not this - follow the author's high-background rule.`,
  },
  {
    // smear above expected size
    trigger: /smear|above the expected|higher than (expected|predicted)|larger than (expected|predicted)|glycos/i,
    text: `
- Smear ABOVE the expected size: usually glycosylation (biology, not technique).
  Confirm with PNGase F (strips N-glycans; band collapses to predicted size). Don't
  lead with degradation (smears downward) or overloading. Unsheared DNA from incomplete
  lysis can also smear lanes -> sonicate.`,
  },
  {
    // target missing: check the biology first
    trigger: /no band|no signal|not detect|nothing (shows|appears)|missing|absent|blank|phospho|secret|cytokine/i,
    text: `
- Target missing but loading control/total protein fine: CHECK THE BIOLOGY before
  changing antibody or load. Is it expressed in this sample (databases, literature,
  positive-control sample)? Phospho/modified forms are often near zero without
  stimulation -> positive-control treatment, phosphatase + protease inhibitors.
  Secreted proteins (e.g. cytokines) leave the cell -> probe concentrated culture
  medium or block secretion (e.g. Brefeldin A). Some antibodies detect only
  over-expressed protein (datasheet sensitivity). Membrane/nuclear/mitochondrial
  targets need sonication. Never re-use diluted antibody.`,
  },
  {
    // extra/lower bands: degradation and real biological bands
    trigger: /extra band|band below|bands below|multiple band|additional band|degrad|band fades|bands fade/i,
    text: `
- Degradation: a lower band (or downward smear) that grows as the lysate ages while the
  full-length band fades. Fix: protease AND phosphatase inhibitors, fresh lysate, keep
  cold. Real extra bands also come from isoforms and modified forms (check the
  datasheet/UniProt), tissue lysates, or too much protein with a sensitive antibody.`,
  },
  {
    // primary diluent: milk vs BSA (generic, so lowest priority)
    trigger: /faint|weak|pale|haz|background|extra band|non-?specific|\bmilk\b|\bbsa\b/i,
    text: `
- Primary diluent depends on the antibody: milk is stricter (less background, fewer
  extra bands) but can suppress signal; BSA keeps signal but can add background. Use
  the datasheet's buffer. Lead cause only if the user's protocol shows a diluent that
  fits the symptom (weak + milk, or background/extra bands + BSA); otherwise at most a
  checklist item.`,
  },
]

/**
 * CST chunks whose trigger matches the user's own symptom text (not band labels).
 * Most specific first; `max` caps how many (photo requests are near the token cap).
 */
export function cstNotesFor(symptomText: string, max = CST_CHUNKS.length): string {
  const hits = CST_CHUNKS.filter((c) => c.trigger.test(symptomText)).slice(0, max).map((c) => c.text)
  return hits.length ? CST_HEADER + hits.join("") + "\n" : ""
}
