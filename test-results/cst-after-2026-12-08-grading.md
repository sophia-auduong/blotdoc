# CST "after" run (main + 5 CST notes) - 2026-12-08 23:28
Same 11 cases, same inputs, same answer key (test-images/cst-answer-key.md) as the 12-07 "before" run.
Pass = expected cause is the #1 cause AND its fix is the first checklist step. Partial = named, but not first.

| Case | Before (12-07) | After (12-08) | After: lead cause -> first fix |
|---|---|---|---|
| CST1 excess secondary | Miss | **Pass** | excess HRP secondary + sensitive ECL -> dilute secondary several-fold |
| CST2 BSA diluent | Partial | Partial | washing -> 3x5 TBST; "BSA weaker than milk" 3rd, "match blocker to antibody" 3rd |
| CST3 milk diluent | Miss | Partial | antibody too dilute; "milk suppressing signal" 3rd, "switch to BSA per datasheet" 3rd |
| CST4 degradation | Miss | **Pass** | protease degradation -> add protease/phosphatase inhibitors, fresh cold lysate |
| CST5 glycosylation smear | Miss | Partial | unsheared DNA -> sonicate; glycosylation + PNGase F 2nd (wrong answers no longer lead) |
| CST6 phospho not detected | Partial | **Pass** | no phospho-form without stimulation -> check biology, positive control, phosphatase inhibitors |
| CST7 secreted protein | Miss | **Pass** | target secreted, absent from lysate -> probe concentrated culture medium |
| Fixed blots (4 "after" images) | 3/4 | 3/4 | unchanged; CST1-after still flagged as saturated |

**Problem cases: before 0 pass / 2 partial / 5 miss -> after 4 pass / 3 partial / 0 miss.**
No regressions on the fixed blots. Token use per call stayed under the per-request cap (11/11 returned 200).

Remaining gaps (not changed before the deadline; untested edits would be riskier than the gap):
- Diluent cases (CST2/3): the app names the diluent but ranks it 3rd even when the protocol line shows it.
- CST5: the smear note's "sonicate" tip pulled unsheared DNA to the top; glycosylation is 2nd.
- CST1-after: a correctly exposed blot with dark bands is still called saturated.
