# Test blot answer key

Expert verdicts from the project author (bench experience). Used to grade the
Troubleshoot mode. `symptom` is the neutral description used in the "with
context" runs: what a user would see, never the cause.

## uneven-transfer.webp
- Expected: Poor transfer / uneven loading
- Verdict: Potential uneven protein load -> check protein loading concentrations.
  Potential transfer issue (gel-membrane contact) -> roll the gel onto the membrane
  with a roller/pin and check for air bubbles; consider a wet transfer.
  Antibody is specific (only control + target bands).
- Symptom: Some lanes much fainter than others
- Band info: Top bands = vinculin loading control ~124 kDa; lower bands = target

## misshapen-bands.jpg
- Expected: Run problem (misshapen/distorted bands)
- Verdict: Improper running conditions, expired running buffer, voltage too high
  (gel run too quickly).
- Symptom: Bands in the right-hand lanes are distorted and droop

## high-background.jpg
- Expected: High background
- Verdict: Re-image with different contrast/brightness; too little primary or
  secondary antibody; non-specific primary antibody; increase wash frequency/time.
- Author's rule (clarified): high background + WEAK bands -> blocking issue (use a
  better blocking solution) or primary antibody too dilute. Excessive non-specific /
  extra bands -> primary or secondary too concentrated. This blot has hazy background
  with faint bands, so "antibody too concentrated" is the wrong lead cause here.
- Symptom: Whole membrane is dark and hazy, bands hard to see

## oversaturated.jpeg
- Expected: Signal saturation
- Verdict: Primary antibody too concentrated; washes too few/short; too much
  protein loaded. Fix: increase primary dilution, wash longer, load less sample.
- Symptom: Top bands are solid black blobs

## smiling-bands.jpg
- Expected: Smiling bands (loading technique / run)
- Verdict: Sample loading technique: heat samples to the proper temperature, use the
  minimum loading dye; wells overfilled and spilling; gel run too fast or overheated.
  Fix: reduce voltage, pre-cool reagents to 4 C, check loading dye concentration,
  reduce sample volume in wells.
- Symptom: Bands are curved into U shapes

## weak-signal.jpg
- Expected: Weak signal
- Verdict: Primary or secondary antibody too dilute -> increase concentration; low
  protein load -> increase sample concentration or use a more efficient lysis buffer.
- Symptom: Bands are pale and low contrast

## nonspecific-background.jpg
- Expected: Non-specific bands + background
- Verdict: Non-specific primary antibody -> find a better-designed antibody raised
  against the target; check cross-reactivity. Re-image with lower brightness/contrast.
  Insufficient blocking or washes -> change blocking technique or increase blocking
  time/concentration; increase wash time or number.
- Symptom: Extra bands below the main band, with dark streaks and blotches
