# BlotDoc

**Bad blot? Find out what went wrong in seconds.**

BlotDoc is an AI troubleshooter for Western blots. Upload a photo of a failed blot (or paste a protocol before you run it) and it returns one ranked likely cause, a short fix checklist, and your protocol steps side by side with suggested changes and the reason for each.

- **Live app:** https://blotdoc.vercel.app
- **How it was tested:** https://blotdoc.vercel.app/results

## Example

<img src="examples/smiling-bands-synthetic.png" alt="Simulated Western blot with smiling bands" width="520">

*Simulated blot, generated in code by [`examples/generate_smiling_bands.py`](examples/generate_smiling_bands.py) (no real lab data). The bands curve into a U shape: a classic sign of a gel that ran too hot.*

| | BlotDoc's answer |
|---|---|
| **Diagnosis** | Smiling Bands (80% confidence) |
| **Likely cause** | Gel overheating / running too fast |
| **Fix checklist** | 1. Lower the running voltage · 2. Pre-cool reagents and run on ice · 3. Check loading-dye concentration and well fill · 4. Verify with a fresh run before transfer |
| **Suggested protocol change** | Run at lower voltage with active cooling (ice / 4 °C), *because smiling indicates gel overheating* |

## What it does

- **Troubleshoot a blot image:** pick what looks wrong (smiling bands, high background, extra bands, uneven lane widths, …), optionally say which band is which, and get a ranked diagnosis.
- **Review a protocol:** paste or upload a protocol (.txt, .docx, .pdf) before running it, and get a risk rating with specific improvements.
- **Revised SOP:** each suggested change is shown next to your original step, with the reason.
- **History:** past blots are saved in your browser with a thumbnail and their failure mode, so recurring problems stand out.

## How it works

BlotDoc runs on a free open model (Qwen via Groq). The gains come from three layers on top of the AI:

1. **Specialist notes:** short troubleshooting notes written from published vendor guides and bench experience, given to the AI for each kind of failure.
2. **Lab rules:** for example, high background almost never means "wash less"; check washes and the amount of TBS-T first. The AI also never guesses which band is the loading control.
3. **Exact checks in code:** load math, antibody species match, membrane pore size vs. target size, gel run temperature, phosphatase inhibitors for phospho-targets, and whether every named control is actually detected. These never miss and are shown in their own card.

## Testing

| Test | Result |
|---|---|
| 7 expert troubleshooting cases (vendor guide answer key) | 0 → **4 correct** after adding specialist notes; 0 misses |
| Head-to-head vs. ChatGPT, 15 cases, rubric written beforehand | **BlotDoc 75.5 vs ChatGPT 65** |
| Advice that breaks the lab's rules | BlotDoc 0, ChatGPT 1 |
| Answer length | About half of ChatGPT's |

Scoring was not blind; see the [results page](https://blotdoc.vercel.app/results) for details and limitations. Raw results are in [`test-results/`](test-results) and [`head-to-head/`](head-to-head). Test blot photos are not included in this repository.

## Run it yourself

```bash
npm install
cp .env.local.example .env.local   # then paste your free Groq key from console.groq.com/keys
npm run dev                        # http://localhost:3000
```

Without a key the app serves sample data, so you can explore the interface.

## Privacy

Uploads are sent to Groq to produce the analysis and are not stored by BlotDoc. Past results (with a small thumbnail) are saved only in your own browser. Don't upload confidential or unpublished data.

## Built with

Next.js, React, Tailwind CSS, TypeScript, Groq (Qwen), deployed on Vercel.
