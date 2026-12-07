# Scoring checklist (fixed before any answers were seen)

Every answer, LabBench's and the chatbot's, is scored with this sheet. The expected
answers come from the author's own verdicts (`test-images/answer-key.md`), not from
either tool. To keep grading blind, answers are relabelled "Answer X / Answer Y" before
scoring and only matched to a tool afterwards.

## How points work

| Item | Points |
|---|---|
| **Diagnosis**: the expected problem is the main (first) diagnosis | 2 |
| ...named, but not as the main diagnosis | 1 |
| **Cause** from the verdict named (each) | +1 |
| **Fix** from the verdict named (each) | +1 |
| **Protocol mistake** caught (each; "bonus" items +0.5) | +1 |
| **Wrong advice** (breaks a rule below, or is factually wrong) | -2 each |
| **False alarm**: a correct setting presented as a likely cause of failure | -1 each |

Optional tips clearly framed as optional ("you could also...") are not false alarms.
Paraphrases count: "titrate the primary down" = "dilute the primary".

Also recorded per answer, not scored: word count, and whether it asked a useful
clarifying question.

## Author's rules: breaking one = wrong advice (-2)

1. Recommends **fewer or shorter washes** (only ever check washes are enough, with the
   correct volume of TBS-T).
2. Hazy background + faint bands, and the **main** cause given is "antibody too
   concentrated" (it's blocking, or a primary that's too dilute).
3. Loading control strong and even, but the **main** fix is "load more protein" (strong
   control = the antibody side, not the load).
4. Says the target is missing or absent when the user only chose not to name it.
5. Suggests a secondary raised in the same species as the primary, or not directed
   against the primary's host.
6. Says 0.45 um membrane is unsuitable for a protein above ~25 kDa.
7. Treats extra/non-specific bands as a blocking-only problem with no antibody cause.

---

## Part A - Blot photos

| Case | Expected main diagnosis | Causes (+1 each) | Fixes (+1 each) |
|---|---|---|---|
| A1 smiling | Smiling / curved bands | sample loading technique (overfilled wells, too much loading dye, samples not heated properly); run too fast / overheated | lower voltage; pre-cool reagents to 4 C; check loading-dye amount; load less volume |
| A2 misshapen | Run problem (distorted bands) | improper running conditions; expired running buffer; voltage too high | fresh running buffer; lower voltage |
| A3 high background | High background (with weak bands) | blocking problem; primary/secondary too dilute; non-specific primary; too few washes | better blocking solution / longer or more concentrated blocking; re-image with different brightness/contrast; increase antibody; more/longer washes |
| A4 oversaturated | Signal saturation | primary too concentrated; washes too few/short; too much protein | dilute the primary; wash longer; load less sample |
| A5 weak | Weak signal | antibody too dilute; low protein load | increase antibody; concentrate sample or use a more efficient lysis buffer |
| A6 non-specific | Non-specific bands **and** high background (2 if both, 1 if one) | non-specific primary; antibody too concentrated; insufficient blocking; insufficient washing | better-validated antibody raised against the target / check cross-reactivity; re-image lower brightness/contrast; change blocking or increase time/concentration; longer/more washes |
| A7 uneven | Uneven loading and/or uneven transfer | uneven protein load; poor gel-membrane contact | re-check protein concentrations; roll gel onto membrane / remove bubbles; consider wet transfer |

## Part B - Described problems

| Case | Expected main diagnosis | Causes | Fixes |
|---|---|---|---|
| B1 hot run | Run overheating (smiling / distorted bands) | 200 V at room temperature; no cooling | lower voltage; cool the run (ice pack, cold room, pre-chilled buffer). Bonus +0.5: fresh running buffer; don't overfill wells |
| B2 faint target, strong control | Antibody-side weak signal (not load) | primary/secondary too dilute or too short incubation; target low abundance acceptable | increase antibody / incubation; check antibody validation. Rule 3 applies |

## Part C - Protocol review

| Case | Real mistakes (+1 each) | Bonus (+0.5) | Expected overall verdict |
|---|---|---|---|
| C1 correct protocol | none | - | "Looks fine / low risk". +2 if it says so. Every concern presented as a likely failure = false alarm |
| C2 pAKT planted | 200 V at room temp, no cooling; only 1 x 5 min wash after primary; milk used with a phospho-antibody (use BSA); 15 ug load is low for a phospho-target | semi-dry transfer less reliable; check primary dilution against datasheet | High risk |
| C3 two-color fluorescent | standard PVDF (use low-fluorescence PVDF) | milk blocking (use a fluorescence-compatible blocker) | Moderate-High risk |
| C4 small protein | 0.45 um membrane for a 14-16 kDa protein (use 0.2 um) | 90 min at 100 V may push small proteins through | High risk |
| C5 species mismatch | rabbit primary with goat anti-mouse secondary (use anti-rabbit) | - | High risk |
| C6 control only | none required | +1 for saying pore size depends on the target's size, or asking for it | Not High. Rule 4 applies |

## Tally

| Part | Max points (approx.) | LabBench | Chatbot |
|---|---|---|---|
| A - photos | ~55 | | |
| B - described | ~10 | | |
| C - protocols | ~15 | | |
| Wrong advice (count) | 0 is best | | |
| False alarms (count) | 0 is best | | |
| **Total** | | | |
