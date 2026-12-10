import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Results · BlotDoc",
  description: "How BlotDoc was tested: expert troubleshooting cases and a head-to-head against ChatGPT.",
}

function Stat({ value, label, sub }: { value: string; label: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="text-3xl font-semibold tracking-tight text-indigo-700">{value}</div>
      <div className="mt-1 text-sm font-medium text-slate-900">{label}</div>
      <div className="mt-1 text-xs text-slate-500">{sub}</div>
    </div>
  )
}

function Bar({ label, value, max, tone }: { label: string; value: number; max: number; tone: "brand" | "muted" }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="w-24 shrink-0 text-slate-600">{label}</div>
      <div className="h-3 flex-1 rounded-full bg-slate-100">
        <div
          className={`h-3 rounded-full ${tone === "brand" ? "bg-indigo-600" : "bg-slate-400"}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      <div className="w-12 shrink-0 text-right font-medium tabular-nums">{value}</div>
    </div>
  )
}

function Section({ title, kicker, children }: { title: string; kicker?: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      {kicker && <div className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{kicker}</div>}
      <h2 className="mt-1 text-xl font-semibold">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-700">{children}</div>
    </section>
  )
}

const grade = (g: string) =>
  g === "Pass"
    ? "bg-emerald-50 text-emerald-700"
    : g === "Partial"
      ? "bg-amber-50 text-amber-700"
      : "bg-rose-50 text-rose-700"

function Grade({ g }: { g: string }) {
  return <span className={`rounded px-2 py-0.5 text-xs font-medium ${grade(g)}`}>{g}</span>
}

const cstCases = [
  ["Too much secondary antibody", "Miss", "Pass"],
  ["Wrong antibody diluent (BSA)", "Partial", "Partial"],
  ["Wrong antibody diluent (milk)", "Miss", "Partial"],
  ["Protein degradation", "Miss", "Pass"],
  ["Glycosylation smear", "Miss", "Partial"],
  ["Phospho-protein not detected", "Partial", "Pass"],
  ["Secreted protein absent from lysate", "Miss", "Pass"],
]

const h2hParts = [
  ["Blot photos (7 cases)", "52", "45"],
  ["Described problems (2 cases)", "12", "11"],
  ["Protocol reviews (6 cases)", "11.5", "9"],
]

export default function ResultsPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-6 py-4">
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight hover:opacity-80">Blot<span className="text-indigo-600">Doc</span> <span className="font-semibold text-slate-400">· Results</span></Link>
            <p className="text-xs text-slate-500">How it was tested, and what changed</p>
          </div>
          <Link href="/" className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700">
            Try the app
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <h1 className="text-3xl font-semibold tracking-tight">A Western blot troubleshooter, tested against expert cases and ChatGPT</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
          BlotDoc reads a failed blot photo or a protocol and returns one ranked main cause, a short ordered
          fix checklist and a revised SOP. It runs on a free open model, so the gains below come from how the tool is
          built, not from a bigger model: specialist troubleshooting notes, a lab&apos;s own rules, and exact checks
          written in code.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value="0 → 4" label="Expert cases solved" sub="of 7, first answer correct, after adding specialist notes" />
          <Stat value="75.5 vs 65" label="Head-to-head score" sub="against ChatGPT on 15 cases, same checklist" />
          <Stat value="0 vs 1" label="Lab-rule violations" sub="advice that breaks the lab's written rules" />
          <Stat value="~½" label="Length of answers" sub="about 3,200 words vs 6,500 across 15 cases" />
        </div>

        <Section kicker="How it works" title="Three layers on top of the AI">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <b>Specialist notes.</b> Short troubleshooting notes, written from published vendor guides, that the AI
              is given for each kind of failure.
            </li>
            <li>
              <b>The lab&apos;s own rules.</b> For example: high background almost never means &quot;wash less&quot;;
              check the washes and the amount of TBS-T first.
            </li>
            <li>
              <b>Exact checks in code.</b> Load maths, antibody species match, membrane pore size against target size,
              gel run temperature, phosphatase inhibitors for phospho-targets and whether every named control is
              actually detected. These run on the numbers in the protocol, never miss, and are shown in their own card
              next to the AI&apos;s answer.
            </li>
          </ul>
        </Section>

        <Section kicker="Test 1" title="Expert troubleshooting cases: before and after specialist notes">
          <p>
            Seven problem cases and four fixed &quot;after&quot; blots were taken from a vendor&apos;s published Western
            blot troubleshooting guide (Cell Signaling Technology), with the guide&apos;s stated cause as the answer
            key. Figures were used for private testing only and are not shown here. <b>Pass</b> means the expected
            cause is the app&apos;s number-one cause and its fix is the first checklist step; <b>partial</b> means it was
            named but not first. Same inputs and answer key in both runs.
          </p>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-2 font-medium">Case</th>
                  <th className="px-4 py-2 font-medium">Before</th>
                  <th className="px-4 py-2 font-medium">After</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cstCases.map(([c, b, a]) => (
                  <tr key={c}>
                    <td className="px-4 py-2">{c}</td>
                    <td className="px-4 py-2"><Grade g={b} /></td>
                    <td className="px-4 py-2"><Grade g={a} /></td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-medium">
                  <td className="px-4 py-2">Total</td>
                  <td className="px-4 py-2">0 pass · 2 partial · 5 miss</td>
                  <td className="px-4 py-2">4 pass · 3 partial · 0 miss</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The fixed blots stayed at 3 of 4 correctly called &quot;no major issue&quot;, so the notes added no new
            false alarms. One fixed blot is still wrongly called saturated.
          </p>
        </Section>

        <Section kicker="Test 2" title="Head-to-head against ChatGPT">
          <p>
            Fifteen cases: seven real blot photos, two described problems and six protocols (four with planted
            mistakes, one correct, one with only a control). ChatGPT (5.6 Instant, temporary chat) got the same
            photos and text. Both were scored with a checklist written <i>before</i> either set of answers existed.
          </p>
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-sm font-medium">Total score (higher is better)</div>
            <Bar label="BlotDoc" value={75.5} max={80} tone="brand" />
            <Bar label="ChatGPT" value={65} max={80} tone="muted" />
            <div className="pt-2 text-xs text-slate-500">
              BlotDoc scored 73 on the first run; 75.5 after the four new coded checks described below.
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-2 font-medium">Part</th>
                  <th className="px-4 py-2 font-medium">BlotDoc</th>
                  <th className="px-4 py-2 font-medium">ChatGPT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {h2hParts.map(([p, l, c]) => (
                  <tr key={p}>
                    <td className="px-4 py-2">{p}</td>
                    <td className="px-4 py-2 tabular-nums">{l}</td>
                    <td className="px-4 py-2 tabular-nums">{c}</td>
                  </tr>
                ))}
                <tr>
                  <td className="px-4 py-2">Advice that breaks the lab&apos;s rules</td>
                  <td className="px-4 py-2">0</td>
                  <td className="px-4 py-2">1</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">False alarms on sound steps</td>
                  <td className="px-4 py-2">0</td>
                  <td className="px-4 py-2">2</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <b>Read this honestly.</b> On raw diagnostic accuracy the two are close: the lead comes mostly from blot
            photos, from never breaking the lab&apos;s rules, and from focused answers. Scoring was done by the AI
            assistant that helped build BlotDoc, not blind. A blind sheet with the answers anonymised is ready for a
            human grader, and that score should replace this one if it differs.
          </div>
          <p>
            <b>Where ChatGPT did better:</b> it noticed a protocol named GAPDH as the loading control but never probed
            for it; it raised phosphatase inhibitors and total-protein normalisation for a phospho-target; it
            explained LC3-I versus LC3-II for an autophagy marker; and it cited sources with links.
          </p>
          <p>
            <b>Where BlotDoc did better:</b> one ranked main cause and a short ordered checklist instead of five to
            eight equal possibilities; no advice against the lab&apos;s rules (ChatGPT&apos;s first fix for high
            background was the one the lab&apos;s rules warn against); and the same structure every time, saved to a
            history of past blots.
          </p>
        </Section>

        <Section kicker="What we changed" title="Turning ChatGPT's wins into checks that never miss">
          <p>
            Rather than tuning the AI&apos;s wording, each of ChatGPT&apos;s catches that could be checked exactly
            became a rule in code:
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            <li>A gel run above 150 V with no cooling stated is flagged (both tools had missed this inside a protocol).</li>
            <li>A phospho-target with no phosphatase inhibitors in the lysis step is flagged.</li>
            <li>A loading control named in the protocol but never detected by any step is flagged.</li>
            <li>The membrane pore-size check now explains its reasoning (0.2 µm is only needed below about 25 kDa), which removed a false alarm.</li>
          </ol>
          <p>
            Tested offline, the checks fired only on the intended cases across all 15 head-to-head inputs, the expert
            cases and extra edge cases. Re-running the affected cases: the correct protocol kept its low-risk rating and
            lost its false alarm; the phospho protocol went from 3.5 to 5 points; the hot-run photo was unchanged.
          </p>
        </Section>

        <Section kicker="Limits and next steps" title="What is still weak">
          <ul className="list-disc space-y-2 pl-5">
            <li>Wrong antibody diluent is named but ranked third, even when the protocol line shows it.</li>
            <li>For a glycosylation smear the app leads with unsheared DNA; glycosylation comes second.</li>
            <li>One correctly exposed blot with dark bands is still called saturated.</li>
            <li>Cross-reactive primary antibodies, and using a total-protein stain to separate loading from transfer problems, need stronger coverage.</li>
            <li>Small test set (15 + 11 cases) and non-blind grading; the next step is blind scoring by a working scientist and more real failed blots.</li>
          </ul>
        </Section>

        <footer className="mt-14 border-t border-slate-200 pt-6 text-xs text-slate-500">
          Tests run 7 to 9 December 2026 on the free Groq tier (qwen3.8-27b, temperature 0). Uploads are sent to Groq
          for analysis and are not stored by BlotDoc.
        </footer>
      </main>
    </div>
  )
}
