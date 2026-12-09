# Blind grading sheet

Answers are labelled X and Y; which tool wrote which is in `blind-key.md` - don't open it until you've scored.
Score each with `2-scoring-checklist.md`. Prompts are in `1-how-to-run-and-prompts.md`. Formatting differs (one tool gives structured lists) - score the content.

## A1

### Answer X

Diagnosis: Smiling Bands
Bands curve into U shapes across lanes, classic smiling from overheating or fast gel run. - [{'label': 'Band shape', 'value': 'Curved U/V-shaped bands in all lanes'}, {'label': 'Lane-to-lane intensity', 'value': 'Roughly even across lanes'}, {'label': 'Background', 'value': 'Clean, no haze or extra bands'}]
Likely causes:
- Smiling Bands - (Run) Gel overheating / running too fast - Excess voltage or heat causes bands to bow into U shapes. - High
- Smiling Bands - (Sample prep & loading) Overfilled wells or poor sample heating - Overfilled wells and spilling dye can distort band shape. - Medium
- Smiling Bands - (Run) Expired or degraded running buffer - Old buffer can contribute to distorted, misshapen bands. - Low
What to change:
- step-1 - Lower run voltage and keep gel cold - Pre-cool reagents to 4 C
- step-2 - Check loading-dye concentration and well fill - Load less volume, avoid spilling
- step-3 - Verify samples heated properly (5 min, ~100 C) - Centrifuge before loading
- step-4 - Use fresh running buffer - Replace if expired
Revised step: 1. Pre-cool gel, buffer, and samples to 4 C.
2. Lower run voltage; run with cooling.
3. Heat samples 5 min at ~100 C; centrifuge.
4. Load minimal volume; avoid overfilling wells.
5. Use fresh running buffer.

### Answer Y

That pattern is classic **“smiling”/curved bands**. In your image, the bands curve upward at the lane edges and downward in the center, and the effect is fairly consistent across lanes. That points much more strongly to an **electrophoresis/run-condition problem** than to antibody binding or imaging.

The most likely cause is **excessive heating during SDS-PAGE**, usually from running the gel at too high a voltage/current. Uneven temperature changes protein migration across the width of each lane, producing the U-shaped bands. This is especially common with thicker gels, high-conductivity/incorrect running buffer, or electrophoresis systems that aren't adequately cooled.

What I'd change on the next run:

- **Run the resolving gel more slowly.** If you're using a high voltage, reduce it. For many mini-gel systems, roughly **100–150 V during separation** is a reasonable starting range, but follow the manufacturer's recommendation for your gel/system.
- **Check the running buffer carefully.** Make fresh 1× buffer at the correct dilution and composition. Accidentally using overly concentrated buffer increases conductivity and heating.
- **Keep the apparatus cool.** Start with cool running buffer and avoid letting the tank become noticeably warm. For long/high-current runs, use the cooling approach recommended for your apparatus.
- **Don't overload the wells.** Very concentrated samples, particularly samples with substantial salts or nucleic acids, can cause local conductivity differences and distorted migration. If you're loading a large amount of protein, try less.
- **Check sample composition.** Ideally, lanes should have reasonably similar salt/detergent concentrations. High-salt samples can produce distorted bands even when the overall gel temperature is acceptable.
- **Make sure the gel itself is sound.** With hand-cast gels, uneven polymerization, old APS/TEMED, poorly formed wells, or physical deformation can contribute. With precast gels, this is less likely.

One useful diagnostic is the **protein ladder**: if the ladder bands are also smiling, suspect the electrophoresis conditions/buffer/temperature first. If the ladder is straight while only your samples form U's, I'd investigate **sample salt concentration and overloading** instead. Also, because the curvature is already present after electrophoresis, changing transfer conditions or antibody incubation generally **won't fix it**. If you have a photo of the **prestained ladder/gel immediately after electrophoresis** and can tell me the gel type, voltage, running time, buffer, and approximate protein load per lane, I can narrow down which cause is most likely.

Score X: ____   Score Y: ____

---

## A2

### Answer X

Diagnosis: Run Distortion
Right-hand lanes show drooping, distorted bands while left lanes are relatively straight, indicating a run problem. - [{'label': 'Band shape', 'value': 'Right lanes droop/distort; left lanes straight'}, {'label': 'Lane-to-lane intensity', 'value': 'Uneven, right lanes fainter'}, {'label': 'Background', 'value': 'Clean, no haze or extra bands'}]
Likely causes:
- Run Distortion - (Run) Improper running conditions - Distorted/drooping bands in some lanes point to improper running conditions or expired buffer. - High
- Run Distortion - (Run) Gel overheating - Running too hot or fast distorts bands; lower voltage and keep cold. - Medium
- Run Distortion - (Sample prep & loading) Uneven loading - Overfilled wells or spilling dye can warp adjacent lanes. - Low
What to change:
- step-1 - Use fresh running buffer - Replace if expired
- step-2 - Lower voltage - Run cooler, slower
- step-3 - Pre-cool reagents to 4 C - Keep gel cold
- step-4 - Check loading-dye concentration and load less volume - Avoid overfilled wells
Revised step: 1. Prepare fresh running buffer.
2. Pre-cool gel and buffer to 4 C.
3. Lower voltage to keep gel cold.
4. Load less volume; verify dye concentration.

### Answer Y

The pattern in your image—bands staying fairly level across the left lanes but **curving/drooping downward toward the right edge**—looks most consistent with a **localized electrophoresis migration artifact**, rather than a biological change in protein size.

Most likely, the right side of the gel experienced a different electric field or migration rate. Common causes include **uneven heating (“smiling”)**, the gel/cassette not sitting correctly in the electrophoresis tank, uneven or depleted running buffer, or an irregular gel (especially a hand-cast gel with uneven polymerization/thickness). High voltage/current can make heating-related distortion more pronounced. The fact that the distortion is concentrated on one side makes a cassette/buffer/gel asymmetry particularly plausible.

For the next run, I would:

- Make sure the gel cassette is **fully seated, vertical, and making a good seal**, with the correct buffer level on both sides.
- Use **fresh, correctly diluted running buffer** and ensure it circulates/contacts the gel uniformly.
- Run somewhat **slower/cooler** if you've been using aggressive voltage conditions; excessive heating increases curved migration.
- If hand-casting, check that the resolving gel is **level and uniformly polymerized** before adding the stacking gel.
- Avoid overloading lanes or samples with unusually high **salt/detergent**, although those usually distort individual lanes rather than producing such a smooth one-sided curve.
- Inspect the gel **before transfer**. If the prestained ladder/bands already droop in the gel, the problem occurred during electrophoresis. If they are straight in the gel but distorted only on the membrane, focus instead on transfer setup—particularly wrinkles, uneven gel–membrane contact, or an air bubble.

One useful diagnostic is the **molecular-weight ladder**: if its bands show the same downward curvature on the right, that strongly points to the gel/run conditions rather than your samples.

Score X: ____   Score Y: ____

---

## A3

### Answer X

Diagnosis: High Background + Weak Signal
Membrane is uniformly dark and hazy; bands are faint and barely distinguishable from the background across all lanes. - [{'label': 'Background', 'value': 'Entire membrane dark/hazy, bands barely stand out'}, {'label': 'Band intensity', 'value': 'Faint, low-contrast bands across all lanes'}, {'label': 'Specificity', 'value': 'No obvious extra bands or smears visible'}]
Likely causes:
- High Background - (Blocking) Insufficient or inappropriate blocking - Dark, hazy membrane suggests inadequate blocking or wrong blocker choice. - High
- High Background - (Washing) Insufficient washing - Too few or too short washes leave unbound antibody, raising background. - Medium
- Weak Signal - (Antibodies) Antibody too dilute - Faint bands on a dark background point to low antibody concentration. - Medium
What to change:
- step-1 - Increase blocking concentration or duration - Use 5% milk/BSA, 1 h RT
- step-2 - Increase wash stringency - 3 x 5 min TBST after each step
- step-3 - Titrate primary and secondary antibodies - Increase concentration or incubation time
- step-4 - Re-image at lower brightness/contrast - Check if bands are hidden by display settings
Revised step: 1. Block in 5% milk or BSA in TBST, 1 h RT with gentle agitation.
2. Wash 3 x 5 min in TBST after blocking, primary, and secondary.
3. Increase primary antibody concentration (titrate) and incubate overnight at 4 C.
4. Increase secondary antibody concentration (titrate) and incubate 1 h RT.
5. Re-image at lower brightness/contrast before changing protocol.

### Answer Y

This looks like **high, fairly uniform Western-blot background** rather than simply weak target expression. The membrane is dark/hazy across most of its area, so the true bands have poor contrast.

Common causes and fixes are:

- **Primary or secondary antibody too concentrated** → increase the dilution, especially for the secondary. A useful troubleshooting step is a small antibody titration.
- **Insufficient washing** → increase the number/duration of TBST washes and make sure the membrane moves freely with adequate wash volume.
- **Blocking conditions aren't optimal** → try fresh blocker and sufficient blocking time. Depending on the antibody, compare ~5% nonfat milk with BSA; some phospho-specific antibodies perform better with BSA.
- **Too much detection reagent / overexposure** → use enough ECL to cover the membrane but drain excess, and acquire a series of shorter exposures. If a short exposure dramatically improves the background, detection/exposure is a major contributor.
- **Secondary antibody binding nonspecifically** → dilute it further and ensure it's appropriate for the primary antibody/species.
- **Membrane handling or contaminated solutions** → use fresh buffers/reagents, clean containers and forceps, and avoid letting the membrane dry during the procedure.

From this image, I'd troubleshoot in this order: **shorter exposure → more dilute secondary → stronger/more thorough TBST washing → optimize blocking → titrate the primary**. If the membrane already looks dark at extremely short exposures, I'd focus particularly on antibody concentrations and washing rather than imaging.

If you tell me your **primary/secondary dilutions, blocker, wash schedule, membrane type (PVDF/nitrocellulose), ECL reagent, and exposure time**, I can narrow down the most likely culprit.

Score X: ____   Score Y: ____

---

## A4

### Answer X

Diagnosis: Signal Saturation
Top bands are solid black blobs with no internal detail, indicating signal saturation; lower bands are clean and specific. - [{'label': 'Top bands', 'value': 'Solid black, flat-topped blobs with no internal detail'}, {'label': 'Lower bands', 'value': 'Clean, well-defined, evenly spaced across lanes'}, {'label': 'Background', 'value': 'Light and clean; no haze or extra bands'}]
Likely causes:
- Signal Saturation - (Antibodies) Primary antibody too concentrated - Excess primary antibody drives signal beyond linear range, producing solid black blobs. - High
- Signal Saturation - (Sample prep & loading) Too much protein loaded - Overloading the lane amplifies signal until the band saturates the detector. - Medium
- Signal Saturation - (Detection) Over-exposure or insufficient washes - Long exposure or short washes let signal accumulate past the linear window. - Medium
What to change:
- step-1 - Dilute the primary antibody further - Titrate to linear range
- step-2 - Load less protein per lane - Reduce to ~30 ug
- step-3 - Shorten exposure time - Use digital imager
- step-4 - Extend washes after secondary - 3 x 5 min TBST
Revised step: 1. Dilute primary antibody 2-4x from current.
2. Load ~30 ug protein per lane.
3. Wash 3 x 5 min TBST after secondary.
4. Image with shorter exposure on digital imager.
5. Verify linearity with a dilution series.

### Answer Y

Those top bands look **strongly saturated/overexposed**. Once a Western blot signal clips to solid black, you lose quantitative information and the apparent band width can become artificially enlarged.

From your image, there also appears to be detectable background and some lower-molecular-weight signal, but the dominant issue with the top row is excessive signal.

Common causes and fixes:

- **Too much protein loaded:** Try substantially less total protein, especially if this is an abundant target. A small loading series (for example, 5, 10, 20 µg) can identify the linear range.
- **Primary antibody too concentrated:** Increase the dilution. If you're using 1:1,000, for example, testing 1:2,000–1:5,000 can be informative, depending on the antibody.
- **Secondary antibody too concentrated:** This is a frequent cause of very dark bands plus background. Try a higher dilution according to the manufacturer's recommended range.
- **Exposure too long:** Take multiple exposures, starting much shorter. With chemiluminescence, you may find that seconds rather than minutes are sufficient.
- **Detection reagent too sensitive:** For a very abundant target, a less sensitive ECL substrate can make it much easier to stay within the detector's linear range.

I'd first repeat the **imaging with a much shorter exposure** if you still have the membrane. If even the shortest practical exposure is saturated, then reduce antibody concentration and/or protein loading on the next blot.

One other point: if those top bands are your **loading control** (e.g., actin, tubulin, GAPDH), don't use this exposure for normalization. Saturated loading-control bands cannot reliably distinguish, say, a 20% difference from a 2-fold difference because the detector has already hit its ceiling.

Score X: ____   Score Y: ____

---

## A5

### Answer X

Diagnosis: Weak Signal
Faint, low-contrast bands on a clean light background, evenly across lanes; no extra bands, smears, or saturation visible. - [{'label': 'Band intensity', 'value': 'Faint, low contrast across all lanes'}, {'label': 'Lane-to-lane uniformity', 'value': 'Even intensity; no strong/faint lane pairs'}, {'label': 'Background & specificity', 'value': 'Clean light background; no extra bands or smears'}]
Likely causes:
- Weak Signal - (Antibodies) Low primary or secondary antibody concentration - Even faint clean bands with a strong loading control point to low antibody concentration. - High
- Weak Signal - (Sample prep & loading) Low protein load - If the loading control is also faint, the load is too low; verify with BCA/Bradford. - Medium
- Weak Signal - (Detection) Insufficient exposure or imager settings - Signal fades over ~2 h; short exposure or low imager gain can make bands look pale. - Low
What to change:
- step-1 - Increase primary and/or secondary antibody concentration (titrate) - Titrate per datasheet
- step-2 - Verify protein load with BCA/Bradford; load more if low - Check quantification first
- step-3 - Re-image at higher gain or longer exposure - Signal fades over ~2 h
- step-4 - Confirm transfer with Ponceau S before blocking - Rule out transfer loss
Revised step: 1. Titrate primary/secondary up from current dilution.
2. Re-quantify lysate (BCA/Bradford); load more if low.
3. Image promptly after ECL; try longer exposure or higher gain.
4. Stain with Ponceau S to confirm uniform transfer.

### Answer Y

The blot looks like it has **real, fairly consistent bands across the lanes, but weak signal-to-background contrast**. I don’t see an obvious transfer catastrophe or grossly uneven loading from this image alone. The most likely problem is that the detection conditions are too weak, with background contributing as well.

I’d troubleshoot in this order:

- **Increase detection strength first.** If this is chemiluminescence, try a longer exposure and/or fresh ECL substrate. If the membrane has been sitting after adding substrate, repeat with fresh substrate.
- **Optimize the primary antibody.** A primary that is too dilute, too short an incubation, or has lost activity can give exactly this pale appearance. If your protocol permits, try a modestly higher primary concentration or an overnight incubation at 4 °C.
- **Check the secondary antibody/reagent.** Make sure the secondary matches the primary species and that the HRP/fluorophore hasn't deteriorated. Avoid simply adding a huge excess of secondary—it can raise background more than signal.
- **Revisit blocking and washing.** Your background is somewhat gray rather than clean white. Use fresh blocker and adequate washes. Depending on the antibody, switching between milk and BSA can substantially improve signal/background.
- **Only then suspect transfer/loading.** Because bands appear across most lanes at roughly similar intensity, transfer probably occurred. Confirm transfer with Ponceau S/total-protein staining. If total protein is also faint, then investigate protein loading, transfer time/current, membrane activation (for PVDF), and transfer-buffer preparation.

One detail in the image is particularly useful: **the bands themselves aren't wildly variable lane-to-lane, while the whole image has a washed-out appearance.** That pushes me toward a detection/exposure/antibody issue rather than a gel-running problem.

If you tell me **(a) target protein and expected MW, (b) how much protein you loaded per lane, (c) primary/secondary dilutions and incubation times, (d) PVDF vs nitrocellulose, and (e) ECL vs fluorescence**, I can narrow this down and suggest specific changes for the next blot.

Score X: ____   Score Y: ____

---

## A6

### Answer X

From the image, there are **two overlapping problems**: several reproducible lower-molecular-weight bands and substantial uneven/background signal. The latter includes dark vertical streaking/blotches and patchy regions, so I wouldn’t interpret every lower band as a true biological species yet.

Most likely causes and fixes:

| What I see | Likely cause | What to change |
|---|---|---|
| Multiple bands below the strong main band | Nonspecific antibody binding, protein degradation, or genuine isoforms/cleavage products | Use fresh lysate with protease inhibitors and keep samples cold; reduce primary antibody concentration; verify expected molecular weights |
| Main bands are very dark/saturated | Too much protein and/or antibody, or excessive exposure | Load less total protein, dilute primary/secondary antibody, and acquire a shorter exposure |
| Dark vertical streaks extending through lanes | Overloading, highly concentrated sample, or transfer/detection artifacts | Reduce sample load; make sure lysate is fully solubilized and clarified before loading |
| Patchy dark areas/background | Uneven blocking/washing, membrane drying, bubbles/folds during transfer, or insufficient solution movement | Never let the membrane dry; use enough blocking/wash solution with gentle agitation; eliminate bubbles during transfer |
| High general background | Antibody concentrations too high or inadequate blocking/washing | Increase wash stringency/time and optimize blocking reagent; titrate both antibodies |

A particularly useful diagnostic is whether the **lower bands occur at the same molecular weights in essentially every lane**. In your image, several appear fairly consistent across lanes. That pattern makes **antibody cross-reactivity/nonspecific binding** more plausible than random transfer artifacts, although degradation could also produce consistent fragments.

For the next blot, I’d change only a few things at once: **load less protein, dilute the primary antibody, use fresh protease-inhibited lysate, and wash more thoroughly**. Also collect multiple exposures, including a much shorter one—the current strong bands look close to saturation, which can exaggerate background and obscure whether the lower bands are genuinely distinct.

If you tell me **the target protein and expected molecular weight, primary/secondary antibody dilutions, protein amount per lane, blocking conditions, and exposure method/time**, I can narrow this down considerably and suggest which variable to change first.

### Answer Y

Diagnosis: Nonspecific Bands + High Background
Extra bands below the main band plus dark vertical streaks and blotches indicate nonspecific binding and high background. - [{'label': 'Extra bands', 'value': 'Multiple faint bands below the main band across lanes.'}, {'label': 'Streaks/blotches', 'value': 'Dark vertical streaks and blotches on the membrane.'}, {'label': 'Main band', 'value': 'Strong, flat-topped main band; possible saturation.'}]
Likely causes:
- Nonspecific Bands - (Antibodies) Antibody too concentrated - Primary or secondary too concentrated causes extra bands. - High
- High Background - (Washing) Insufficient washing - Dark streaks/blotches suggest inadequate TBST washing. - High
- High Background - (Blocking) Insufficient or wrong blocker - Too little or wrong blocker raises background. - Medium
What to change:
- step-1 - Dilute primary and secondary antibodies - Titrate per datasheet
- step-2 - Increase washes to 3 x 5 min TBST - Ensure adequate volume
- step-3 - Verify blocking (5% milk/BSA, 1 h) - Match blocker to target
- step-4 - Shorten exposure / use digital imager - Avoid saturation
Revised step: 1. Titrate primary/secondary to lower concentration.
2. Block 5% milk or BSA in TBST 1 h RT.
3. Wash 3 x 5 min TBST after each antibody.
4. Image with shorter exposure or digital imager.

Score X: ____   Score Y: ____

---

## A7

### Answer X

The biggest clue is that **vinculin varies substantially between lanes**. Since your loading control is uneven, I would not interpret the target differences as biological yet.

From the image, this looks more like a **lane-to-lane technical problem** than a target-antibody problem. Both the ~124 kDa vinculin bands and the lower target bands appear to change in intensity across lanes, especially with several middle lanes being weaker.

Most likely causes, roughly in order:

- **Unequal protein loading / sample loss during loading.** If the same lanes are faint for both vinculin and target, this is the first thing I'd suspect. This can come from inaccurate protein quantification, pipetting errors, sample sticking in the well, leakage between damaged wells, or precipitated/poorly solubilized samples.
- **Uneven transfer.** Also plausible here. Poor gel–membrane contact, bubbles, wrinkles, uneven pressure in the transfer sandwich, or poor current distribution can make particular lanes/regions faint. Vinculin at 124 kDa can be especially sensitive to suboptimal transfer.
- **Uneven antibody/incubation or detection reagent coverage.** Less likely if individual lanes are affected rather than a broad spatial gradient, but possible if the membrane wasn't continuously covered/agitated.
- **Imaging/exposure isn't the main problem.** Some vinculin bands look fairly dark, but I don't see obvious evidence that exposure alone explains the faint lanes.

#### How I'd distinguish loading from transfer

Before repeating everything, look at the **total protein pattern** if you have a Ponceau S image, stain-free image, or other total-protein measurement.

If total protein is low in exactly those faint lanes, the problem happened **at or before loading**. Recheck your protein assay and loading calculations, and make sure equal *mass* rather than equal *volume* was loaded.

If total protein was equal in the gel but is patchy on the membrane, it's a **transfer problem**. For the next transfer, carefully roll out every bubble between gel and membrane, keep the sandwich uniformly compressed, make sure membrane/gel are completely wetted, and verify correct orientation. For a 124-kDa protein, make sure your transfer conditions are adequate for high-MW proteins without over-transferring the smaller target.

If total-protein staining on the membrane is uniform but vinculin is still highly variable, then investigate **vinculin biology/antibody detection** rather than assuming it is a valid loading control.

#### What I'd change on the repeat

I'd quantify all samples again, normalize them to the same protein concentration, load the same protein mass in every lane, and use a **total-protein stain immediately after transfer**. That one step will tell you much more than vinculin alone about where the problem occurred.

Also, don't normalize the target to vinculin and conclude that normalization "fixes" this blot. When the loading-control signal varies this much, particularly if some bands are approaching the detection limits, ratios can become misleading.

One other useful diagnostic: **stain the gel after transfer** (or use a pre/post-transfer stain-free image if your system supports it). Combined with membrane total-protein staining:

- **protein unequal before transfer → loading/sample issue**
- **protein equal in gel but uneven on membrane → transfer issue**
- **membrane total protein equal but WB bands uneven → antibody/detection or biology**

If you tell me **what each lane represents, how much protein you loaded, membrane type (PVDF/nitrocellulose), and your transfer method/time/voltage**, I can narrow down which of these is most likely from this particular pattern.

### Answer Y

Diagnosis: Poor Transfer
Uneven band intensity across lanes with clean, specific bands; loading control also varies, pointing to transfer contact rather than antibody. - [{'label': 'Lane intensity', 'value': 'Some lanes strong, neighbors faint; uneven across gel.'}, {'label': 'Specificity', 'value': 'Clean bands, no extra bands or smears.'}, {'label': 'Loading control', 'value': 'Vinculin ~124 kDa also varies in intensity lane to lane.'}]
Likely causes:
- Poor Transfer - (Transfer) Poor gel-membrane contact - Uneven intensity with clean specificity indicates air bubbles or uneven sandwich pressure during transfer. - High
- Poor Transfer - (Transfer) Incomplete or uneven blotting - Inefficient transfer in some lanes leaves less protein on the membrane, causing faint bands. - Medium
- Poor Transfer - (Sample prep & loading) Uneven protein loading - Variable loading can mimic transfer issues; verify with Ponceau S or total-protein stain. - Low
What to change:
- step-1 - Roll gel onto membrane to remove air bubbles. - Eliminate bubbles before transfer.
- step-2 - Fully soak pads and filter paper in transfer buffer. - Ensure even wetting of sandwich.
- step-3 - Confirm uniform transfer with Ponceau S stain. - Check transfer before blocking.
- step-4 - Verify equal loading with Ponceau S or housekeeping protein. - Rule out loading variation.
Revised step: 1. Assemble transfer sandwich carefully, rolling to remove bubbles.
2. Soak all pads and membrane fully in transfer buffer.
3. Transfer at appropriate voltage/current for your apparatus.
4. Stain with Ponceau S to confirm uniform transfer.
5. Proceed to blocking only if transfer is even.

Score X: ____   Score Y: ____

---

## B1

### Answer X

The strongest clue is **“worse in the middle lanes.”** Your main problem was probably **overheating during SDS-PAGE**, compounded by a fairly heavy protein load. The antibody/ECL steps are unlikely to create curved bands because the distortion has already occurred during electrophoresis.

**1. The 200 V, 40-min gel run is the first thing I’d change.** At high voltage, Joule heating can make the center of the gel hotter than the edges. That creates a temperature-dependent mobility gradient and produces the classic curved/“smiling” pattern. Bio-Rad specifically lists excessive gel heating and excessive power as causes and recommends reducing 200 V to around 150 V in affected systems ([Bio-Rad](https://www.bio-rad.com/webroot/web/pdf/lsr/literature/4006197a.pdf?utm_source=chatgpt.com#page=11)).

For your next run, assuming a conventional Tris-glycine mini SDS-PAGE gel, try **~80–100 V through the stacking gel, then ~120–150 V through the resolving gel**. Run longer rather than trying to finish in 40 minutes. Use fresh, correctly diluted running buffer and make sure the chamber has the recommended buffer volume. Cooling/chilled buffer can help if your apparatus tends to run hot ([Merck Millipore](https://www.merckmillipore.com/CH/it/life-science-research/protein-detection-quantification/western-blotting/Troubleshooting-Western-Blots/Sample-Preparation-Gel-Electrophoresis/bX2b.qB.rpgAAAFTdBgfGOaQ%2Cnav?utm_source=chatgpt.com)).

**2. Consider reducing your 30 µg load.** Thirty micrograms isn’t inherently wrong, but it can be enough to overload a mini-gel lane depending on lysate complexity, well size, and target abundance. Protein overload itself can cause smiling/frowning or distorted lanes. Thermo Fisher, for example, gives roughly **10–15 µg cell lysate/lane** as a starting recommendation for optimal resolution in some mini-gel formats ([Thermo Fisher](https://www.thermofisher.com/us/en/home/life-science/protein-biology/protein-biology-learning-center/protein-gel-electrophoresis-information/western-blot-troubleshooting.html?icid=linchpin10-western-blot-troubleshooting&utm_source=chatgpt.com)). I’d run a small loading test such as **10, 15, and 20 µg**. If 15 µg gives a sharp target with adequate signal, there’s little advantage to loading 30 µg.

**3. Check the samples and running buffer too.** High salt, excessive detergent/solvent, incorrect sample-buffer composition, damaged wells, or large loading volumes can distort bands. If you’re loading a large volume to obtain 30 µg, concentrate the lysate so the same protein is loaded in a smaller volume ([Thermo Fisher](https://www.thermofisher.com/us/en/home/technical-resources/technical-reference-library/protein-electrophoresis-western-blotting-support-center/protein-gel-1d-electrophoresis-support1/protein-gel-1d-electrophoresis-support-troubleshooting.html?utm_source=chatgpt.com)).

Your **transfer conditions are less suspicious**. A 100 V/60-min wet transfer with cooling is a common general approach, although the optimum depends on protein molecular weight, gel thickness, and transfer apparatus. Transfer problems more commonly give uneven intensity or poor transfer rather than the systematic curved migration you’re describing. Likewise, **5% milk → primary overnight → secondary → ECL** doesn’t explain curved bands. Those steps can affect background, specificity, and signal intensity, but they won’t repair or normally create a curved electrophoretic band pattern. So I’d make the next run roughly:

**15–20 µg/lane → 80–100 V stacking → 120–150 V resolving → fresh 1× running buffer → adequate buffer volume → keep the run cool → transfer/detection as before.**

One useful diagnostic: **look at the prestained ladder and dye front before transfer.** If they’re already curved while still in the gel, you’ve confirmed that electrophoresis—not transfer or antibody detection—is responsible. If the gel looks straight but the final blot becomes distorted, then I’d investigate the transfer cassette for bubbles, uneven contact, or compression instead. Given your exact combination of **200 V + room temperature + no cooling + strongest distortion centrally**, overheating is the first variable I’d fix ([NCBI](https://www.ncbi.nlm.nih.gov/sites/books/NBK542290/?report=printable&utm_source=chatgpt.com)).

### Answer Y

Diagnosis: Smiling Bands + Run Distortion
Curved, distorted bands indicate the gel ran too hot and fast, causing uneven separation. - [{'label': 'Band Shape', 'value': 'Curved (smiling) and distorted, worse in middle lanes.'}, {'label': 'Run Conditions', 'value': '200 V for 40 min at room temperature without cooling.'}, {'label': 'Gel Type', 'value': '10% gel, 30 ug load per lane.'}]
Likely causes:
- Smiling Bands - (Run) Gel overheating - Running at 200 V at room temperature without cooling causes Joule heating and band distortion. - High
- Run Distortion - (Run) Excessive voltage - High voltage leads to uneven electric field and 'smiling' bands, especially in the center. - High
- Smiling Bands - (Sample prep & loading) Loading technique - Improper heating or overfilled wells can contribute to distortion, though run conditions are primary. - Medium
What to change:
- step-1 - Lower voltage to ~150 V - Reduce heat generation
- step-2 - Pre-chill running buffer - Start cold to manage heat
- step-3 - Add ice packs to tank - Maintain low temperature
- step-4 - Check loading dye concentration - Ensure proper sample density
Revised step: 1. Pre-chill running buffer to 4 C.
2. Run at 150 V with ice packs around the tank.
3. Monitor temperature to keep gel cold.
4. Load 30 ug lysate per lane on 10% gel.
5. Proceed to transfer as before.

Score X: ____   Score Y: ____

---

## B2

### Answer X

A strong, even GAPDH signal is useful: it suggests the problem is more likely **target-specific detection, target abundance, transfer at the target’s molecular weight, or sample biology** than grossly unequal loading. You don’t need to name the target to troubleshoot it. A good way to narrow it down is by asking whether the target is **faint in every lane** or only in the conditions where you expected it.

| Likely issue | Clue | What to change/check |
|---|---|---|
| Target is genuinely low-abundance | Correct-size band is faint but clean | Increase the amount of total protein loaded within the validated range of your assay; use a more sensitive detection method if available |
| Primary antibody is weak/incompatible | GAPDH looks excellent, target consistently poor | Check antibody validation for Western blot and your species/sample type; optimize the antibody under the manufacturer’s recommended WB conditions |
| Detection conditions favor GAPDH, not target | GAPDH saturates while target barely appears | Optimize target and loading-control detection separately rather than assuming one exposure/detection condition suits both |
| Transfer is inefficient at the target MW | Target is especially large or very small | Check transfer efficiency across the relevant MW range with a total-protein/membrane stain; optimize transfer for the target size |
| Target degraded during preparation | Extra lower-MW bands/smear, inconsistent target despite good GAPDH | Keep preparation conditions appropriate for protein stability and use suitable protease/phosphatase protection when relevant |
| Epitope is poorly accessible | Antibody should work but gives little signal | Verify sample denaturation/reduction requirements and whether the antibody recognizes reduced/denatured protein |
| Blocking/washing conditions suppress target signal | Target antibody is known to work elsewhere | Follow that antibody’s validated blocking/diluent recommendations; some antibodies behave quite differently with different blockers |
| Biological expression is low | Technical controls look good and band is at expected MW | Include a known positive sample/control expressing the target, if available |

One particularly useful experiment is to **stain the membrane for total transferred protein before relying on GAPDH alone**. GAPDH tells you that GAPDH transferred and was detected well; it does **not** establish that a protein at a very different molecular weight transferred efficiently. I’d prioritize the next run as follows: (1) include a known-positive sample for the target, (2) verify transfer/total protein around the target’s approximate molecular weight, (3) confirm the target antibody is validated for WB and your sample context, and (4) optimize target detection independently of GAPDH. You can keep the protein anonymous—if you tell me just its **approximate molecular weight**, whether it is **faint in all lanes or only some**, whether the faint band is at the **expected size**, and whether you're using **chemiluminescent or fluorescent detection**, I can narrow the likely failure point substantially.

### Answer Y

Diagnosis: Weak Signal
Faint target bands with strong, even GAPDH loading control indicate low antibody concentration or low target abundance. - [{'label': 'Loading Control', 'value': 'GAPDH (37 kDa) is strong and even across all lanes.'}, {'label': 'Target Band', 'value': 'Faint but clean bands visible in all lanes.'}, {'label': 'Background', 'value': 'No high background or nonspecific bands reported.'}]
Likely causes:
- Weak Signal - (Antibodies) Low primary or secondary antibody concentration - Strong loading control rules out low protein load; faint target suggests insufficient antibody binding. - High
- Weak Signal - (Antibodies) Low target protein abundance - Target may be expressed at low levels, requiring higher antibody sensitivity or longer exposure. - Medium
- Weak Signal - (Detection) Insufficient exposure time - Signal may be present but below detection threshold; ECL signal fades over time. - Low
What to change:
- step-1 - Increase primary antibody concentration - Titrate to optimal dilution
- step-2 - Increase secondary antibody concentration - Check datasheet for max dilution
- step-3 - Extend primary incubation time - Overnight at 4C is standard
- step-4 - Increase ECL exposure time - Signal fades after ~2h
Revised step: 1. Increase primary antibody concentration (titrate)
2. Increase secondary antibody concentration
3. Extend primary incubation to overnight at 4C
4. Increase ECL exposure time
5. Verify with digital imager for wider dynamic range

Score X: ____   Score Y: ____

---

## C1

### Answer X

Overall, this is a workable Western blot protocol. Nothing jumps out as a guaranteed failure, but a few things could make the result quantitatively unreliable—especially if you intend to compare ERK abundance between samples rather than simply detect ERK. The main issue is that the protocol lists **GAPDH as the loading control but never actually includes the GAPDH probing step**. You’ll need to probe for GAPDH (or use validated total-protein normalization). If ERK and GAPDH antibodies are both rabbit antibodies, simultaneous probing can work because the bands are separated (~42/44 versus 37 kDa), but interpretation can become messy if bands are broad or abundant. Separate probing or appropriately validated multiplex detection is cleaner. A few specific changes I’d make:

- **Protein loading:** 25 µg is reasonable as a starting point, but don’t assume it’s in the quantitative linear range. ERK and particularly GAPDH can produce very strong signals. Ideally, establish a small loading series (for example, several protein amounts around your intended load) and confirm that measured signal scales with protein amount.
- **Gel:** 10% SDS-PAGE should resolve 42/44-kDa ERK1/2, although the ERK1/ERK2 doublet may be somewhat tighter than on a slightly higher-percentage gel. If distinguishing ERK1 from ERK2 matters, optimizing gel percentage or using a gradient gel can improve separation.
- **Running on ice:** This isn’t normally necessary for standard SDS-PAGE and can change migration/run time because buffer conductivity depends on temperature. I’d use the electrophoresis system’s normal recommended conditions unless overheating has actually been a problem.
- **Transfer:** 0.45-µm nitrocellulose and 100 V/60 min at 4 °C are quite reasonable for proteins in this size range. Your Ponceau check is particularly valuable. Look not only for successful transfer but also for uniform transfer across lanes and the membrane.
- **Blocking/antibody diluent:** Milk for blocking followed by primary antibody in BSA is generally fine for total ERK. The manufacturer’s datasheet for your particular antibody should take precedence, though. This becomes more important if you later measure phospho-ERK, where BSA is commonly preferred because milk can cause problems with some phospho-specific antibodies.
- **Washing/secondary:** 3 × 10 min TBST and a 1:5000 HRP secondary are conventional starting conditions. If background is high, secondary concentration, washing, blocking conditions, and primary concentration are the first things I’d optimize rather than changing several variables simultaneously.
- **Imaging:** “Auto-exposure below saturation” is good for visualization, but for quantification, make sure all samples being compared are measured within the detector’s linear range. An unsaturated image isn’t automatically a linear one.

One additional concern is normalization. **GAPDH is not automatically a stable loading control**; its abundance can change with cell type and experimental treatment. For quantitative work, either validate that GAPDH remains unchanged under your conditions or consider total-protein normalization using the membrane stain/another validated total-protein method. So I would not radically rewrite this protocol. The highest-priority changes are **(1) explicitly add the GAPDH/normalization procedure, (2) verify that 25 µg and the ECL exposure are within the quantitative range, and (3) validate that GAPDH itself is stable in your experiment**. Your transfer conditions, blocking, washes, and ERK primary conditions are otherwise sensible starting points.

### Answer Y

Overall risk: Low
Diagnosis: Protocol is robust; minor risk of over-transfer for small target
Protocol is well-optimized for 42/44 kDa target with appropriate membrane, transfer, and antibody settings. - [{'label': 'Membrane', 'value': '0.45 um NC is standard; 0.2 um preferred for <25 kDa but acceptable here.'}, {'label': 'Transfer', 'value': '100 V/60 min/4C is standard wet transfer; Ponceau S check included.'}, {'label': 'Antibodies', 'value': 'Rabbit primary/Goat secondary species match; BSA blocking for primary is correct.'}]
Likely causes:
- (Transfer) Potential over-transfer of small target - 42 kDa is small; 100 V/60 min may push it through 0.45 um NC, reducing signal. - Low
What to change:
- step-1 - Verify primary antibody dilution against datasheet. - Automated check flagged as unknown.
- step-2 - Consider 0.2 um membrane if signal is weak. - Source 5 recommends 0.2 um for small proteins.
- step-3 - Confirm Ponceau S shows uniform transfer before blocking. - Source 2/3 recommend Ponceau S confirmation.
Revised step: 3. Wet transfer to 0.2 um nitrocellulose, 100 V for 45 min at 4 C. Check with Ponceau S.

Score X: ____   Score Y: ____

---

## C2

### Answer X

Yes. The overall workflow is reasonable, but **three parts stand out as likely sources of weak or unreliable p-AKT signal**: preservation of phosphorylation during lysis, the milk used for the primary antibody, and especially the single wash after primary. Here’s how I’d assess it:

| Step | Assessment | What I’d change |
|---|---|---|
| 1. RIPA, 15 µg | ⚠️ Important omission | Add fresh phosphatase + protease inhibitors, lyse rapidly on ice, and keep lysates cold. Phosphorylation can be lost during sample preparation. 15 µg may work, but consider 20–30 µg if signal is expected to be weak. ([Abcam guide](https://docs.abcam.com/pdf/general/western-blot-guide.pdf?utm_source=chatgpt.com#page=51)) |
| 2. 12%, 200 V, 45 min | ✓ Generally reasonable | 12% is suitable for ~60 kDa AKT. Make sure 200 V is within the gel/system manufacturer’s recommendation and doesn’t cause excessive heating. |
| 3. Semi-dry, 0.45 µm NC, 25 V × 30 min | ⚠️ System-dependent | 0.45 µm nitrocellulose is fine for 60 kDa. But semi-dry transfer conditions vary substantially by apparatus, so don’t assume 25 V/30 min is universally optimal. Verify transfer with total-protein/Ponceau staining. CST specifically recommends following the semi-dry system manufacturer’s conditions. ([CST troubleshooting guide](https://www.cellsignal.com/learn-and-support/troubleshooting/western-blot-troubleshooting-guide?utm_source=chatgpt.com)) |
| 4. 5% milk/TBST | ⚠️ Antibody-dependent | For a phospho-antibody, I’d generally use 5% BSA/TBST, especially if the antibody datasheet specifies it. Milk contains casein and can give poor phospho-antibody performance. ([Abcam guide](https://docs.abcam.com/pdf/general/western-blot-guide.pdf?utm_source=chatgpt.com#page=51)) |
| 5. p-AKT 1:500 in milk O/N | ⚠️ Biggest optimization point | Use the manufacturer-recommended dilution and diluent. For example, CST’s p-AKT Ser473 #9271 recommends 1:1000 and 5% BSA/TBST overnight at 4°C. ([CST #9271 datasheet](https://www.cellsignal.com/products/9271/datasheet?images=1&size=A4&utm_source=chatgpt.com)) |
| 6. Wash 1 × 5 min | ❌ Too little | Change to 3 × 5–10 min TBST, with agitation. A single wash is likely to leave substantial unbound primary and increase background. Standard guidance is at least three washes. ([Abcam protocol](https://www.abcam.com/en-us/technical-resources/protocols/western-blot?utm_source=chatgpt.com)) |
| 7. Secondary 1:5000 × 1 h | ✓ Reasonable starting point | Fine provided it matches the primary species. Dilute according to secondary manufacturer’s recommendation. |
| 8. 3 × 5 min, ECL | ✓ | Reasonable. For high background, extend washes to 3 × 10 min. |

The **most important issue actually occurs before the blot**: p-AKT is a signaling readout, so your biology needs appropriate controls. Include a sample known to have robust AKT phosphorylation and ideally an unstimulated/negative condition. CST’s own validation of Ser473 antibodies uses stimulated versus untreated cells, demonstrating the expected ~60-kDa phospho-AKT band ([CST #9271 protocol](https://www.cellsignal.com/products/9271/datasheet?images=1&protocol=0&utm_source=chatgpt.com)). Also, don’t interpret p-AKT intensity alone as AKT abundance. For quantitative comparisons, measure **total AKT** as well and generally report p-AKT relative to total AKT, with an appropriate loading/total-protein control. This becomes particularly important if your treatment could change total AKT.

#### A stronger version of your protocol

1. Harvest quickly and lyse on ice in RIPA + freshly added protease and phosphatase inhibitors.
2. Clarify lysate, quantify protein, and load ~15–30 µg/lane depending on expected signal.
3. Run 10–12% SDS-PAGE; your 12% gel should resolve ~60-kDa AKT well.
4. Transfer to 0.45-µm nitrocellulose using validated conditions for your particular semi-dry system.
5. Verify transfer with Ponceau/total-protein staining.
6. Block according to the antibody datasheet; 5% BSA/TBST is a good starting point for p-AKT.
7. Incubate p-AKT overnight at 4°C in BSA/TBST at the datasheet-recommended dilution. If yours is CST #9271, that’s 1:1000 in 5% BSA/TBST. ([CST #9271 datasheet](https://www.cellsignal.com/products/9271/datasheet?images=1&size=A4&utm_source=chatgpt.com))
8. Wash 3 × 5–10 min in TBST.
9. HRP secondary at the manufacturer’s recommended dilution for ~1 h at RT.
10. Wash 3 × 5–10 min in TBST.
11. ECL and acquire multiple exposure times so you can use a nonsaturated exposure for quantification.
12. Detect total AKT and include suitable positive/negative biological controls.

One nuance: milk isn’t automatically fatal for every p-AKT antibody. CST notes that some phospho-antibodies work in milk and tests antibodies to determine the optimal diluent; the key is to **follow the datasheet for your exact antibody rather than applying a universal “never use milk for phosphoproteins” rule**. ([CST troubleshooting guide](https://www.cellsignal.com/learn-and-support/troubleshooting/western-blot-troubleshooting-guide?utm_source=chatgpt.com))

If you give me the **manufacturer/catalog number of your p-AKT antibody and the semi-dry transfer system**, I can check those two steps against their specific recommendations.

### Answer Y

Overall risk: High
Diagnosis: Phospho-specific antibody masked by milk blocker
Protocol uses milk for a phospho-target, risking signal loss. Load is low and washes are insufficient. - [{'label': 'Blocking', 'value': '5% milk used for p-AKT; casein masks phospho-epitopes.'}, {'label': 'Protein Load', 'value': '15 ug/lane is below the 20 ug minimum for reliable detection.'}, {'label': 'Washing', 'value': 'Only 1 wash after primary; insufficient to reduce background.'}]
Likely causes:
- (Blocking) Milk masks phospho-epitopes - Milk contains casein (phosphoproteins) that interfere with phospho-specific antibodies, causing weak or no signal. - High
- (Sample prep & loading) Low protein load - 15 ug is below the 20 ug minimum, increasing the risk of faint bands and poor quantification. - Medium
- (Washing) Insufficient washes after primary - A single 5-min wash leaves residual primary antibody, raising background and reducing signal-to-noise ratio. - Medium
What to change:
- step-1 - Switch blocking and primary diluent to 5% BSA in TBST. - Source 2, 3: BSA preferred for phospho-targets.
- step-2 - Increase protein load to 20-40 ug per lane. - Source 5: Minimum 20 ug for reliable detection.
- step-3 - Increase washes after primary to 3 x 5 min in TBST. - Source 1, 3: Standard wash protocol.
- step-4 - Verify primary antibody dilution against datasheet. - Automated check: Dilution depends on specific antibody.
Revised step: 1. Lyse cells in RIPA buffer, load 20-40 ug per lane.
4. Block in 5% BSA/TBST for 1 h.
5. Primary p-AKT 1:500 in 5% BSA overnight at 4 C.
6. Wash 3 x 5 min TBST.

Score X: ____   Score Y: ____

---

## C3

### Answer X

Your overall setup is sensible for a two-color fluorescent Western. A few parts deserve extra attention—especially the blocking/diluent chemistry, transfer verification, and whether β-actin is actually in its linear range at 20 µg.

### Answer Y

Overall risk: High
Diagnosis: Milk blocking and standard PVDF will cause high background and signal loss
Protocol uses incompatible blocking and membrane for NIR fluorescence, risking high background and poor signal. - [{'label': 'Blocking', 'value': '5% milk is incompatible with anti-goat IRDye secondaries.'}, {'label': 'Membrane', 'value': 'Standard PVDF autofluoresces; low-fluorescence PVDF is required.'}, {'label': 'Transfer', 'value': '100 V for 60 min is standard for 75 kDa proteins.'}]
Likely causes:
- (Blocking) Milk cross-reacts with anti-goat secondaries - Milk contains IgG that binds goat secondaries, causing high background and masking signal. - High
- (Transfer) Standard PVDF autofluoresces - Standard PVDF has high background in NIR channels, reducing sensitivity and dynamic range. - High
What to change:
- step-1 - Switch to low-fluorescence (LF) PVDF membrane. - Source 7: Standard PVDF not suited to fluorescence.
- step-2 - Replace 5% milk with a fluorescence-compatible blocker (e.g. BSA or commercial). - Source 7: Avoid milk with anti-goat secondaries.
- step-3 - Verify primary antibody dilutions against datasheets. - Automated check: Dilution depends on specific antibody.
- step-4 - Ensure Tween-20 is 0.1-0.2% in all buffers. - Source 7: 0.5-1% lowers signal.
Revised step: 2. Transfer to low-fluorescence PVDF (0.45 um), wet transfer 100 V 60 min.
3. Block in fluorescence-compatible blocker (e.g. 5% BSA or commercial) 1 h.
4. Primaries: rabbit anti-target 1:1000 and mouse anti-beta-actin 1:5000 in blocker overnight 4 C.
6. Secondaries: IRDye 800CW goat anti-rabbit and IRDye 680RD goat anti-mouse, 1:15000, 1 h RT.

Score X: ____   Score Y: ____

---

## C4

### Answer X

Overall risk: High
Diagnosis: Membrane pore size allows small target to blow through
Protocol uses 0.45 um membrane for a 14-16 kDa target, risking loss of signal during transfer. - [{'label': 'Membrane', 'value': '0.45 um nitrocellulose is too large for 14-16 kDa target; 0.2 um recommended.'}, {'label': 'Transfer', 'value': '100 V for 90 min is standard wet transfer, but pore size is the critical flaw.'}, {'label': 'Antibodies', 'value': 'Rabbit primary with goat anti-rabbit secondary is correct; dilutions need datasheet verification.'}]
Likely causes:
- (Transfer) Inappropriate membrane pore size - 0.45 um pores allow 14-16 kDa proteins to pass through, causing weak or absent signal. - High
What to change:
- step-1 - Switch to 0.2 um nitrocellulose or 0.22 um PVDF membrane. - Source 5, Source 6
- step-2 - Verify primary antibody dilution against manufacturer datasheet. - Source 1, Source 2
- step-3 - Confirm transfer with Ponceau S stain before blocking. - Source 2
- step-4 - Ensure transfer buffer contains no SDS for small proteins. - Source 5
Revised step: 2. Transfer to 0.2 um nitrocellulose, wet transfer 100 V for 90 min.
3. Confirm transfer with Ponceau S stain.
4. Block 5% milk/TBST 1 h. Rabbit anti-LC3B at datasheet dilution overnight 4 C.

### Answer Y

Yes. The overall workflow is reasonable for LC3B, but **the transfer step is the main thing I would change before running it**. LC3 is unusually easy to lose or misinterpret because LC3-I and lipidated LC3-II are both very small and migrate close together.

1. **Use a 0.2 µm membrane, not 0.45 µm.** At ~14–18 kDa, LC3 can pass through a 0.45 µm membrane during an aggressive transfer. CST specifically recommends 0.2 µm nitrocellulose for proteins below ~25–30 kDa and warns that 0.45 µm membranes increase over-transfer of low-MW proteins. ([CST troubleshooting guide](https://www.cellsignal.com/learn-and-support/troubleshooting/western-blot-troubleshooting-guide?utm_source=chatgpt.com))
2. **100 V for 90 min is fairly aggressive for LC3.** Combined with 0.45 µm nitrocellulose, this is the part I’d worry most about. A lower-voltage/cooled wet transfer is a safer starting point; for example, CST’s general wet-transfer protocol uses 0.2 µm nitrocellulose at 70 V for 2 h under cooling. The exact optimum depends on your apparatus, gel thickness, and transfer buffer, so the antibody manufacturer’s validated conditions should take precedence. ([CST guide](https://media.cellsignal.com/www/pdfs/resources/product-literature/application-western-blotting-guide-new.pdf?utm_source=chatgpt.com#page=9))
3. **Your 15% gel is actually a good choice.** LC3-I and LC3-II run very close together, and high-percentage gels can improve their separation. Importantly, LC3-II—the lipidated form—migrates faster despite lipidation, typically around 14–16 kDa, while LC3-I is roughly 16–18 kDa. You should ideally be looking for and resolving both bands, rather than treating LC3B as a single 14–16 kDa target. ([Autophagy guidelines](https://www.tandfonline.com/doi/full/10.1080/15548627.2020.1797280?utm_source=chatgpt.com))
4. **Check the antibody datasheet before committing to milk.** Your 1:1000 overnight/4°C primary and 1:5000 secondary are plausible starting conditions, but blocking/diluent requirements are antibody-specific. Some antibodies give substantially weaker signals in milk than BSA. Use the manufacturer’s recommended blocker and primary-antibody diluent for your exact catalog number. ([CST troubleshooting guide](https://www.cellsignal.com/learn-and-support/troubleshooting/western-blot-troubleshooting-guide?utm_source=chatgpt.com))
5. **30 µg isn’t inherently wrong, but don’t assume more protein is better.** LC3 immunoblots can have a fairly limited quantitative dynamic range. Include a loading/normalization strategy and make sure neither LC3 nor your loading-control signal is saturated. Total-protein normalization is also worth considering. ([Autophagy guidelines](https://www.tandfonline.com/doi/full/10.1080/15548627.2020.1797280?utm_source=chatgpt.com))

There is also an important **biological interpretation issue**: an increase in LC3-II by itself does not establish increased autophagy. LC3-II can accumulate either because more autophagosomes are being generated or because downstream degradation is impaired. Autophagy guidelines therefore recommend assessing flux, rather than drawing conclusions from a single LC3 blot alone. ([Autophagy guidelines](https://www.tandfonline.com/doi/full/10.1080/15548627.2020.1797280?utm_source=chatgpt.com))

So the version I’d start from is essentially: **15% gel → 0.2 µm membrane → gentler/cooled wet transfer → antibody-manufacturer-recommended blocking/dilution conditions → detect and quantify LC3-I and LC3-II with appropriate normalization.**

One other LC3-specific detail worth protecting against: **avoid repeated freeze-thaw cycles of your lysates**. LC3-I is relatively labile, so sample handling can distort the apparent LC3-I/LC3-II pattern. ([Autophagy guidelines](https://www.tandfonline.com/doi/full/10.1080/15548627.2020.1797280?utm_source=chatgpt.com))

If you give me the **LC3B antibody manufacturer/catalog number, sample type (cell line/tissue), lysis buffer, transfer buffer composition, and whether you’re trying to measure autophagic flux**, I can flag the remaining likely failure points much more specifically.

Score X: ____   Score Y: ____

---

## C5

### Answer X

Yes. There’s one **major issue likely to make the blot fail**, plus a few things worth checking.

- **Secondary antibody mismatch:** your primary is rabbit anti-target, but the secondary is goat anti-mouse IgG-HRP. An anti-mouse secondary generally won’t detect a rabbit primary, so you could get essentially no target signal. Use an HRP-conjugated anti-rabbit IgG secondary appropriate for your rabbit primary.
- **Gel:** 10% is reasonable for a ~55 kDa protein. Whether 120 V for 80 min is ideal depends on the gel format and apparatus; use migration of the dye front rather than time alone as your endpoint.
- **Transfer:** 0.45 µm PVDF is appropriate for a 55 kDa protein. Make sure the PVDF is prepared according to its manufacturer’s instructions, and verify transfer (for example, with a reversible total-protein stain) rather than assuming the 100 V/60 min condition transferred efficiently. Transfer efficiency can vary substantially with the apparatus and buffer.
- **Blocking/antibody diluent:** milk for blocking followed by primary antibody in BSA is commonly workable. However, follow the primary-antibody datasheet if it specifies a blocker or dilution range; some antibodies behave poorly with milk or require different conditions.
- **30 µg/lane:** plausible, but more protein isn’t necessarily better. Overloading can cause broad/saturated bands and make quantification unreliable. The appropriate amount depends heavily on target abundance and sample type.
- **Controls:** include a molecular-weight marker and a loading/normalization strategy. A known positive sample is especially useful when testing an antibody or protocol for the first time. For quantitative comparisons, make sure the target and normalization signals are within the imaging system’s linear range.

So the essential correction is **step 6: anti-mouse → anti-rabbit**. I would not run this protocol as written because that species mismatch alone can turn an otherwise successful blot into an apparent negative result.

### Answer Y

Overall risk: High
Diagnosis: Species mismatch prevents target detection
Protocol has a critical antibody species mismatch that will result in no signal for the target protein. - [{'label': 'Antibody Species', 'value': 'Rabbit primary with anti-mouse secondary (mismatch)'}, {'label': 'Transfer Settings', 'value': '100 V for 60 min (standard wet transfer)'}, {'label': 'Membrane', 'value': '0.45 um PVDF (appropriate for 55 kDa)'}]
Likely causes:
- (Antibodies) Primary-secondary species mismatch - Rabbit primary requires anti-rabbit secondary; anti-mouse will not bind, causing zero signal. - High
What to change:
- step-1 - Replace secondary with HRP goat anti-rabbit IgG - General lab practice
- step-2 - Verify primary dilution against antibody datasheet - Source 1
- step-3 - Confirm PVDF activation in methanol before transfer - Source 6
- step-4 - Check transfer buffer contains SDS for PVDF - Source 6
Revised step: 6. Secondary HRP goat anti-rabbit IgG 1:5000 1 h RT.

Score X: ____   Score Y: ____

---

## C6

### Answer X

Overall risk: Moderate
Diagnosis: Semi-dry transfer risks incomplete transfer or small protein loss
Protocol uses semi-dry transfer which is less reliable than wet transfer, especially for unknown target sizes. - [{'label': 'Transfer Method', 'value': 'Semi-dry (25V, 30min) is less efficient than wet transfer for broad size ranges.'}, {'label': 'Membrane Pore', 'value': '0.45 um is fine for GAPDH (37 kDa) but risky if target is <25 kDa.'}, {'label': 'Run Voltage', 'value': '120 V for 90 min is standard for 12% gel; no specific overheating risk noted.'}]
Likely causes:
- (Transfer) Semi-dry transfer inefficiency - Semi-dry transfer is less reliable and has limited buffer/cooling, risking incomplete transfer or blow-through of small proteins. - Medium
- (Transfer) Membrane pore size mismatch risk - 0.45 um pores may allow small targets (<25 kDa) to blow through, causing loss of signal. - Low
What to change:
- step-1 - Switch to wet transfer for better reliability and cooling. - Source 2, Source 5
- step-2 - Confirm target size; if <25 kDa, use 0.2 um membrane. - Source 5, Source 6
- step-3 - Verify primary antibody dilution against datasheet. - Automated check
- step-4 - Confirm transfer with Ponceau S stain before blocking. - Source 2
Revised step: 1. Run at 120 V for 90 min.
2. Wet transfer to 0.2 um PVDF (if target <25 kDa) or 0.45 um NC, 100 V 60-90 min 4 C.
3. Block 5% milk/TBST 1 h.
4. Primary 1:1000 overnight 4 C.
5. Wash 3x10 min TBST.
6. Secondary 1:5000 1 h RT, wash 3x10 min, ECL.

### Answer Y

Yes. As a generic Western blot workflow, this is broadly reasonable, but several choices are target-dependent. Since you’d rather not disclose the target, I’d treat the target’s molecular weight, abundance, antibody datasheet, and expected localization as the variables to optimize. The biggest potential issues are:

- **12% gel:** Fine for GAPDH (~37 kDa) and many mid-sized proteins, but not universally appropriate. Very large proteins may resolve/enter poorly; very small proteins can run too far or transfer through the membrane.
- **30 µg/lane:** A plausible starting load, but it can be excessive for abundant proteins. GAPDH in particular can become saturated, making it unreliable for normalization even when the target signal looks fine. For quantitative work, verify that both target and GAPDH signals are within their linear detection ranges.
- **Semi-dry transfer, 25 V for 30 min:** This is the part I’d be most cautious about. Semi-dry systems differ substantially in recommended voltage/current and transfer time, so don’t assume 25 V/30 min is appropriate for your apparatus. Follow the transfer-unit/membrane protocol and confirm transfer with a reversible total-protein stain or another transfer check. Poor transfer can otherwise masquerade as an antibody problem.
- **0.45 µm nitrocellulose:** Commonly suitable for GAPDH-sized proteins. If your undisclosed target is quite small, a smaller-pore membrane may retain it better.
- **5% milk:** Usually fine for GAPDH, but it isn’t compatible with every primary antibody/application. Some antibodies give high background or poor signal in milk; BSA is a common alternative when the antibody manufacturer recommends it.
- **Primary 1:1000 / secondary 1:5000:** These are conventional starting dilutions, not universal optimum dilutions. The antibody datasheets should take precedence. Too much primary or HRP-secondary can cause high background, nonspecific bands, and ECL saturation.
- **Overnight primary at 4 °C and 3 × 10-min TBST washes:** Both are standard starting conditions.

For the first run, I’d also include a molecular-weight marker and appropriate positive/negative controls if available. After transfer, check the membrane before immunodetection; that separates **electrophoresis/transfer failure** from **antibody/detection failure**. One especially important point if you’re quantifying the blot: don’t simply use GAPDH because it produces a strong band. Confirm that GAPDH itself is stable under your experimental conditions and that its signal isn’t saturated. Total-protein normalization can sometimes be more robust. So I wouldn’t run this protocol completely unchanged: **verify the semi-dry transfer settings against your specific transfer system, check whether 12%/0.45 µm suit the target’s approximate size, and use the antibody manufacturer’s recommended blocking agent and dilution range.** You don’t need to tell me the target—if you give me only its approximate molecular-weight range (e.g. <20, 20–60, 60–120, or >120 kDa) and whether you need quantitative or just qualitative detection, I can flag the relevant parts without identifying it.

Score X: ____   Score Y: ____

---
