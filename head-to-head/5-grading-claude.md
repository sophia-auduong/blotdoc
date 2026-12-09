# Head-to-head grading (graded by Claude, NOT blind)

LabBench run: 2026-12-07 (final version, with CST notes). ChatGPT: 5.6 Instant, temporary chat,
2026-12-09. Both scored with `2-scoring-checklist.md`, which was written before either set of
answers existed.

**Caveat:** Claude helped build LabBench and knew which answer was which, so this grading is not
neutral. `4-blind-sheet.md` lets a human grader re-score blind; use that score if it differs.

| Case | LabBench | ChatGPT | Notes |
|---|---|---|---|
| A1 smiling | 8 | 7 | LabBench also names loading-dye / well-fill fixes |
| A2 misshapen | 7 | 7 | Tie; ChatGPT adds cassette-seating check |
| A3 high background | 9 | 5 | ChatGPT's first cause is "antibody too concentrated" = rule 2 (-2); never suggests more antibody |
| A4 oversaturated | 8 | 6 | ChatGPT doesn't mention washing |
| A5 weak | 6 | 5 | |
| A6 non-specific | 8 | 9 | ChatGPT names cross-reactivity and degradation; LabBench misses "non-specific primary" |
| A7 uneven | 6 | 6 | Tie; ChatGPT's loading-vs-transfer diagnostic is excellent |
| B1 run hot | 6 | 6 | ChatGPT +0.5 x2 bonus, but blames the normal 30 ug load (false alarm -1) |
| B2 faint target, strong control | 6 | 5 | ChatGPT lists "load more protein" first in its table (not as main fix, so no rule-3 penalty) |
| C1 correct protocol | 1 | 1 | Both say it's sound (+2); LabBench: "42 kDa is small, 0.45 um" (-1); ChatGPT: "running on ice not needed" (-1) |
| C2 pAKT planted | 3.5 | 4 | **Both missed 200 V at room temp with no cooling** (ChatGPT called it reasonable) |
| C3 two-color fluorescent | 1.5 | 0.5 | ChatGPT's reply is one paragraph (37 words), confirmed on re-run 12-09; +0.5 for flagging "blocking/diluent chemistry"; misses standard PVDF |
| C4 small protein | 1 | 1.5 | ChatGPT also flags 100 V x 90 min |
| C5 species mismatch | 1 | 1 | Both caught it |
| C6 control only | 1 | 1 | Both: pore size depends on target size; neither said High |
| **Total** | **73** | **65** | |
| Wrong advice (author's rules) | **0** | 1 (A3) | |
| False alarms | 1 | 2 | |
| Words (all 15) | ~3,200 | ~6,500 | LabBench answers are about half as long |

By part: photos A1-A7 LabBench 52 vs 45; described B1-B2 12 vs 11; protocols C1-C6 9 vs 9.

## What ChatGPT did better (not scored by the checklist)
- C1: noticed the protocol names GAPDH as loading control but has no GAPDH probing step (a real omission
  nobody planted).
- C2: phosphatase inhibitors in lysis, total-AKT normalisation, stimulated/unstimulated controls.
- C4: LC3-I vs LC3-II and autophagic flux. A7/B2: total-protein stain to separate loading from transfer.
- Cites sources with links and asks useful clarifying questions.

## What LabBench did better
- Follows the lab's own rules: no rule breaks; ChatGPT broke rule 2 on the most common failure (A3).
- Ranks one main cause and a short ordered checklist; ChatGPT often lists 5-8 equal possibilities.
- Exact checks in code (load maths, species match, pore size vs target) - never misses those.
- Half the words; same structure every time, saved to Lab Analytics.

## Shared gaps -> next steps
- Both missed the hot run (200 V, room temp, no cooling) inside a protocol review (C2), though both catch
  it when it's the described problem (B1). Add a coded check: voltage >150 V with no cooling = flag.
- LabBench: add "check the protocol includes every control it names" (C1) and phosphatase inhibitors for
  phospho-targets in review mode (C2).

## Update 2026-12-09: four coded checks added after studying ChatGPT's wins
New checks in `lib/protocol-check.ts` (exact, run in code, shown in the app's checks card and given to the AI):
1. Gel run above 150 V with no cooling stated / at room temperature.
2. Phospho-target with no phosphatase inhibitors in the lysis step.
3. Loading control named in the protocol but never detected by any step.
4. Pore-size pass now tells the AI why (0.2 um only needed below ~25 kDa).

Offline: fired only on the intended cases (B1, C1, C2) across all 15 head-to-head inputs, the CST
inputs and 3 edge cases. AI re-run of C1, C2, B1 (`test-results/h2h-checks-2026-12-09.jsonl`):

| Case | Before | After | What changed |
|---|---|---|---|
| C1 correct protocol | 1 | **2** | Still Low risk; "42 kDa is small" false alarm gone; now catches the missing GAPDH step (ChatGPT's best catch) |
| C2 pAKT planted | 3.5 | **5** | 200 V uncooled run now caught (missed by both tools before); phosphatase inhibitors added; semi-dry flagged. The 200 V and 15 ug items appear in the checks card, not in the AI's own text |
| B1 run hot | 6 | 6 | No regression; same diagnosis and fixes |

**LabBench total after checks: 75.5 vs ChatGPT 65.** False alarms: LabBench 0, ChatGPT 2.
The blind sheet keeps the original 12-07 answers (the like-for-like test).
