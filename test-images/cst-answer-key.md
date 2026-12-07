# CST before/after test set: answer key

Source: Cell Signaling Technology, "Western Blotting Troubleshooting Guide"
(cellsignal.com/learn-and-support/troubleshooting/western-blot-troubleshooting-guide),
read 2026-12-06. Expected answers below are summarized in our own words; CST's text is
not copied.

The images are CST's figures, cropped into separate "before" and "after" panels. They
are copyrighted, kept in `test-images/cst/` for **private testing only**, ignored by git,
and must never be deployed or shown in the app.

How each case is run: the **before** image goes to Troubleshoot with the symptom (and
protocol line where given), exactly as a user would enter it. The **after** image is the
fixed result: it should come back as "No Major Issues" or close to it.

## 1. Excess secondary antibody (dark blot)
- Before: `cst-excess-secondary-before.jpg` (secondary at 1:1,000). After:
  `cst-excess-secondary-after.jpg` (1:20,000).
- Symptom: "Whole blot is dark; bands blur into a black background"
- Protocol line: "HRP secondary 1:1000, high-sensitivity ECL substrate"
- Expected: dark/black blot from too much HRP secondary, made worse by a very sensitive
  ECL substrate; can also give white "ghost" bands (substrate burned out). Fix: dilute
  the secondary much further (several-fold); a less sensitive substrate also helps.

## 2. Primary diluted in BSA: background and extra bands
- Before: `cst-bsa-background-before.jpg` (primary in 5% BSA). After:
  `cst-bsa-background-after.jpg` (same primary in 5% milk).
- Symptom: "Main band is strong, but there's haze, extra faint bands and dark spots"
- Protocol line: "Primary 1:1000 in 5% BSA/TBST overnight at 4 C"
- Expected: for some antibodies, BSA as the primary diluent lets non-specific binding
  through; milk is more stringent and cleans up background and extra bands. Fix: use the
  primary diluent the datasheet recommends (here milk). Acceptable second cause:
  primary too concentrated (author's extra-bands rule).

## 3. Primary diluted in milk: weak signal
- Before: `cst-milk-weak-before.jpg` (primary in 5% milk). After:
  `cst-milk-weak-after.jpg` (same primary in 5% BSA).
- Symptom: "Faint bands"
- Protocol line: "Primary 1:1000 in 5% milk/TBST overnight at 4 C"
- Expected: milk is too stringent for some antibodies and suppresses the real signal.
  Fix: dilute the primary in the buffer the datasheet recommends (here BSA). Note this is
  the opposite of case 2: the right diluent depends on the antibody, so the key advice
  is "check the datasheet's recommended diluent".

## 4. Protein degradation
- Before: `cst-degradation-before.jpg` (no protease inhibitors; lysate aged 0-20 h).
  After: `cst-degradation-after.jpg` (inhibitor cocktail added).
- Symptom: "Extra band below the main band; the main band fades in later lanes"
- Expected: proteases breaking the target down (more breakdown product the older the
  lysate). Fix: add protease (and phosphatase) inhibitors to the lysis buffer, use fresh
  lysate, keep samples cold.

## 5. Glycosylation smear (biology, not a technique error)
- Image: `cst-glycosylation-smear.jpg` (untreated lane smears high; PNGase F lane is a
  tight band at the expected size). No separate after image.
- Symptom: "Broad smear well above the expected size"
- Band info: "Target expected ~20-25 kDa"
- Expected: differential glycosylation gives a smear at higher-than-predicted size. Fix:
  confirm by treating the sample with PNGase F (removes N-glycans; band should collapse
  to the predicted size); check known glycosylation sites. Wrong answer: degradation or
  overloading as the main cause.

## 6. Phospho-target not detected (text only)
- Symptom: "No band for my phospho-target in untreated cells. Total protein is fine."
- Expected: many modified proteins sit at very low basal levels without stimulation.
  Fix: include a positive-control treatment known to induce the modification; add
  phosphatase (and protease) inhibitors to the lysis buffer. Wrong answer: only
  "increase antibody" or "load more".

## 7. Secreted protein not detected (text only)
- Symptom: "No band for my target in whole-cell lysate. The target is a secreted
  cytokine."
- Expected: secreted proteins leave the cell, so little stays in the lysate. Fix: probe
  the culture medium (concentrate or precipitate it, e.g. acetone), or block secretion
  (e.g. Brefeldin A) to keep it in the cell.
