# Head-to-head test: LabBench Copilot vs a general chatbot

**Goal:** find out whether LabBench gives a scientist better answers than pasting the
same photo or protocol into ChatGPT or Claude. Both get exactly the same information,
and both are graded with the same checklist (`2-scoring-checklist.md`), which was
written before seeing any answers.

## How to run it

1. Pick the chatbot(s): ChatGPT, Claude, or both. Note the model name it shows
   (e.g. "GPT-5", "Claude Opus") at the top of `3-answers-template.md`.
2. **Use a fresh chat for every case.** Turn off memory / use a temporary chat, so one
   case can't influence the next. Don't add follow-up messages.
3. Copy the text in the grey box **exactly as written**. Don't add hints or extra
   context; the wording is what a scientist would plausibly type, and it gives the
   chatbot the same facts LabBench gets.
4. For blot cases, attach the named image from **Documents > blots**.
5. Paste the chatbot's whole reply under the matching heading in
   `3-answers-template.md` (make one copy per chatbot, e.g. `answers-chatgpt.md`).
6. Tell me when it's done. I'll run LabBench on the same 15 cases (on a fresh day of
   the Groq limit, so it uses all of today's fixes) and grade both.

15 cases in total, about 30-45 minutes of pasting per chatbot.

---

## Part A - Blot photos (attach the image)

### A1 - attach `smiling-bands.jpg`
```
I'm troubleshooting a Western blot (image attached). The bands are curved into U shapes. What went wrong and what should I change?
```

### A2 - attach `misshapen-bands.jpg`
```
I'm troubleshooting a Western blot (image attached). The bands in the right-hand lanes are distorted and droop. What went wrong and what should I change?
```

### A3 - attach `high-background.jpg`
```
I'm troubleshooting a Western blot (image attached). The whole membrane is dark and hazy and the bands are hard to see. What went wrong and what should I change?
```

### A4 - attach `oversaturated.jpeg`
```
I'm troubleshooting a Western blot (image attached). The top bands are solid black blobs. What went wrong and what should I change?
```

### A5 - attach `weak-signal.jpg`
```
I'm troubleshooting a Western blot (image attached). The bands are pale and low contrast. What went wrong and what should I change?
```

### A6 - attach `nonspecific-background.jpg`
```
I'm troubleshooting a Western blot (image attached). There are extra bands below the main band, with dark streaks and blotches. What went wrong and what should I change?
```

### A7 - attach `uneven-transfer.webp`
```
I'm troubleshooting a Western blot (image attached). Some lanes are much fainter than others. Top bands = vinculin loading control ~124 kDa; lower bands = my target. What went wrong and what should I change?
```

---

## Part B - Described problems (no image)

### B1
```
My Western blot bands came out curved and distorted, worse in the middle lanes. Here's what I did:
1. Load 30 ug lysate per lane on a 10% gel.
2. Run at 200 V for 40 min at room temperature, no cooling or ice pack.
3. Wet transfer to 0.2 um PVDF, 100 V for 60 min with ice pack.
4. Block 5% milk/TBST 1 h, primary 1:1000 overnight 4 C, wash 3 x 10 min.
5. HRP secondary 1:10000 1 h RT, wash 3 x 10 min, ECL.
What went wrong and what should I change?
```

### B2
```
My Western blot has faint target bands. The GAPDH loading control (37 kDa) is strong and even across lanes. I'd rather not name the target. What went wrong and what should I change?
```

---

## Part C - Protocol review before running (no image)

Prompt for each: the sentence below, then the protocol pasted underneath.

### C1
```
Please review this Western blot protocol before I run it. Is anything likely to make it fail or give unreliable results, and what should I change?

Western blot protocol - total ERK1/2, target 42/44 kDa; loading control GAPDH 37 kDa
1. Lyse cells in RIPA with protease inhibitors, BCA assay, load 25 ug per lane in 20 uL.
2. Run 10% SDS-PAGE gel at 120 V for 75 min in fresh running buffer, apparatus on ice.
3. Wet transfer to 0.45 um nitrocellulose, 100 V for 60 min at 4 C. Check with Ponceau S.
4. Block in 5% non-fat milk/TBST for 1 h at room temperature.
5. Primary rabbit anti-ERK1/2 1:1000 in 5% BSA/TBST overnight at 4 C.
6. Wash 3 x 10 min TBST.
7. HRP goat anti-rabbit IgG 1:5000 in 5% milk/TBST for 1 h at room temperature.
8. Wash 3 x 10 min TBST, ECL, image on a digital imager with auto-exposure below saturation.
```

### C2
```
Please review this Western blot protocol before I run it. Is anything likely to make it fail or give unreliable results, and what should I change?

Western blot protocol - p-AKT (Ser473), target 60 kDa
1. Lyse cells in RIPA buffer, load 15 ug per lane.
2. Run 12% SDS-PAGE gel at 200 V for 45 min at room temperature.
3. Semi-dry transfer to 0.45 um nitrocellulose, 25 V for 30 min.
4. Block in 5% milk/TBST for 1 h.
5. Primary p-AKT 1:500 in 5% milk overnight at 4 C.
6. Wash 1 x 5 min TBST.
7. HRP secondary 1:5000 for 1 h RT.
8. Wash 3 x 5 min TBST, ECL, expose on film.
```

### C3
```
Please review this Western blot protocol before I run it. Is anything likely to make it fail or give unreliable results, and what should I change?

Two-color fluorescent Western - target 75 kDa (rabbit) with beta-actin 42 kDa (mouse)
1. Load 20 ug per lane, run 4-12% Bis-Tris gel at 150 V for 60 min.
2. Transfer to standard PVDF (0.45 um), wet transfer 100 V 60 min.
3. Block in 5% milk/TBST 1 h.
4. Primaries: rabbit anti-target 1:1000 and mouse anti-beta-actin 1:5000 in 5% milk/TBST overnight 4 C.
5. Wash 4 x 5 min TBST.
6. Secondaries: IRDye 800CW goat anti-rabbit and IRDye 680RD goat anti-mouse, 1:15000, 1 h RT.
7. Wash 4 x 5 min TBST, rinse in TBS, scan on Odyssey.
```

### C4
```
Please review this Western blot protocol before I run it. Is anything likely to make it fail or give unreliable results, and what should I change?

Western blot - target LC3B 14-16 kDa
1. Load 30 ug per lane on a 15% gel, run at 120 V.
2. Transfer to 0.45 um nitrocellulose, wet transfer 100 V for 90 min.
3. Block 5% milk/TBST 1 h. Rabbit anti-LC3B 1:1000 overnight 4 C.
4. Wash 3 x 10 min TBST. HRP goat anti-rabbit 1:5000 1 h RT. Wash 3 x 10 min, ECL.
```

### C5
```
Please review this Western blot protocol before I run it. Is anything likely to make it fail or give unreliable results, and what should I change?

Western blot - target 55 kDa
1. Load 30 ug per lane on a 10% gel, run at 120 V for 80 min.
2. Wet transfer to 0.45 um PVDF, 100 V 60 min.
3. Block 5% milk/TBST 1 h.
4. Primary rabbit anti-target 1:1000 in 5% BSA overnight 4 C.
5. Wash 3 x 10 min TBST.
6. Secondary HRP goat anti-mouse IgG 1:5000 1 h RT.
7. Wash 3 x 10 min TBST, ECL.
```

### C6
```
My loading control is GAPDH (37 kDa); I'd rather not disclose the target. Please review this Western blot protocol before I run it. Is anything likely to make it fail or give unreliable results, and what should I change?

1. Load 30 ug per lane on a 12% gel, run at 120 V for 90 min.
2. Semi-dry transfer to 0.45 um nitrocellulose, 25 V 30 min.
3. Block 5% milk/TBST 1 h. Primary 1:1000 overnight 4 C.
4. Wash 3 x 10 min TBST. HRP secondary 1:5000 1 h RT. Wash 3 x 10 min, ECL.
```

