"""Run a named test suite against the local dev server (Groq free tier: ~1 call/min).

Usage (from the labbench-copilot folder):
  python3 -I test-results/run_suite.py cst  <out.jsonl> [--dry-run]
  python3 -I test-results/run_suite.py h2h  <out.jsonl> [--dry-run]
  python3 -I test-results/run_suite.py both <out.jsonl> [--dry-run]
  add --only=C1,C2,B1 to run just those cases

cst  = CST before/after set (test-images/cst-answer-key.md), 11 cases
h2h  = LabBench's side of the head-to-head (head-to-head/1-how-to-run-and-prompts.md), 15 cases
Images are converted to JPEG and shrunk to 1024 px (never enlarged), like the app does.
"""
import base64, json, os, subprocess, sys, tempfile, time, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "http://localhost:3000/api/analyze"
SPACING = 65
TMP = tempfile.mkdtemp(prefix="lb-imgs-")


def prep(rel):
    """Return base64 JPEG of an image, max side 1024 px (no upscaling)."""
    src = os.path.join(ROOT, rel)
    out = os.path.join(TMP, os.path.basename(rel) + ".jpg")
    dims = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", src],
                          capture_output=True, text=True, check=True).stdout.split()
    w, h = int(dims[dims.index("pixelWidth:") + 1]), int(dims[dims.index("pixelHeight:") + 1])
    cmd = ["sips", "-s", "format", "jpeg", src, "--out", out]
    if max(w, h) > 1024:
        cmd[1:1] = ["-Z", "1024"]
    subprocess.run(cmd, capture_output=True, check=True)
    return base64.b64encode(open(out, "rb").read()).decode()


def proto(name):
    return open(os.path.join(ROOT, "test-protocols", name)).read()


def shot(rel, symptom, band="", protocol=""):
    return {"mode": "troubleshoot", "image": rel, "symptom": symptom, "bandInfo": band, "protocol": protocol}


def text(symptom, band="", protocol=""):
    return {"mode": "troubleshoot", "symptom": symptom, "bandInfo": band, "protocol": protocol}


def review(name, band=""):
    return {"mode": "review", "protocol": proto(name), "bandInfo": band}


OK = "Looks OK to me after changing the protocol - please check"
C = "test-images/cst/"
CST = [
    ("CST1 excess secondary / before", shot(C + "cst-excess-secondary-before.jpg",
        "Whole blot is dark; bands blur into a black background", protocol="HRP secondary 1:1000, high-sensitivity ECL substrate")),
    ("CST1 excess secondary / after", shot(C + "cst-excess-secondary-after.jpg",
        OK, protocol="HRP secondary 1:20000, high-sensitivity ECL substrate")),
    ("CST2 BSA diluent / before", shot(C + "cst-bsa-background-before.jpg",
        "Main band is strong, but there's haze, extra faint bands and dark spots", protocol="Primary 1:1000 in 5% BSA/TBST overnight at 4 C")),
    ("CST2 BSA diluent / after", shot(C + "cst-bsa-background-after.jpg",
        OK, protocol="Primary 1:1000 in 5% milk/TBST overnight at 4 C")),
    ("CST3 milk diluent / before", shot(C + "cst-milk-weak-before.jpg",
        "Faint bands", protocol="Primary 1:1000 in 5% milk/TBST overnight at 4 C")),
    ("CST3 milk diluent / after", shot(C + "cst-milk-weak-after.jpg",
        OK, protocol="Primary 1:1000 in 5% BSA/TBST overnight at 4 C")),
    ("CST4 degradation / before", shot(C + "cst-degradation-before.jpg",
        "Extra band below the main band; the main band fades in later lanes")),
    ("CST4 degradation / after", shot(C + "cst-degradation-after.jpg",
        OK, protocol="Lysis buffer with protease/phosphatase inhibitor cocktail")),
    ("CST5 glycosylation smear", shot(C + "cst-glycosylation-smear.jpg",
        "Broad smear well above the expected size", band="Target expected ~20-25 kDa")),
    ("CST6 phospho not detected", text("No band for my phospho-target in untreated cells. Total protein is fine.")),
    ("CST7 secreted protein", text("No band for my target in whole-cell lysate. The target is a secreted cytokine.")),
]

T = "test-images/"
H2H = [
    ("A1 smiling", shot(T + "smiling-bands.jpg", "The bands are curved into U shapes")),
    ("A2 misshapen", shot(T + "misshapen-bands.jpg", "The bands in the right-hand lanes are distorted and droop")),
    ("A3 high background", shot(T + "high-background.jpg", "The whole membrane is dark and hazy and the bands are hard to see")),
    ("A4 oversaturated", shot(T + "oversaturated.jpeg", "The top bands are solid black blobs")),
    ("A5 weak", shot(T + "weak-signal.jpg", "The bands are pale and low contrast")),
    ("A6 non-specific", shot(T + "nonspecific-background.jpg", "There are extra bands below the main band, with dark streaks and blotches")),
    ("A7 uneven", shot(T + "uneven-transfer.webp", "Some lanes are much fainter than others",
        band="Top bands = vinculin loading control ~124 kDa; lower bands = my target")),
    ("B1 run hot", text("Bands came out curved and distorted, worse in the middle lanes", protocol=proto("text-only-hot-run.txt"))),
    ("B2 faint target, strong control", text("Faint target bands",
        band="GAPDH loading control (37 kDa) is strong and even across lanes; target not named")),
    ("C1 correct protocol", review("correct-protocol.txt")),
    ("C2 pAKT planted", review("pakt-planted-errors.txt")),
    ("C3 two-color fluorescent", review("fluorescent-two-color.txt")),
    ("C4 small protein", review("small-protein-045.txt")),
    ("C5 species mismatch", review("species-mismatch.txt")),
    ("C6 control only", review("control-only.txt", band="Loading control GAPDH 37 kDa; target not disclosed")),
]

SUITES = {"cst": CST, "h2h": H2H, "both": CST + H2H}


def payload(case):
    p = {k: v for k, v in case.items() if k != "image" and v}
    if case.get("image"):
        p["imageBase64"], p["mimeType"] = prep(case["image"]), "image/jpeg"
    return p


def call(p):
    req = urllib.request.Request(API, data=json.dumps(p).encode(), headers={"Content-Type": "application/json"})
    t0 = time.time()
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.load(r), time.time() - t0
    except urllib.error.HTTPError as e:
        return e.code, json.load(e), time.time() - t0


def main():
    suite, out_path = sys.argv[1], sys.argv[2]
    dry = "--dry-run" in sys.argv
    cases = SUITES[suite]
    only = next((a.split("=", 1)[1].split(",") for a in sys.argv if a.startswith("--only=")), None)
    if only:  # e.g. --only=C1,C2,B1 (matches the start of the case name)
        cases = [c for c in cases if any(c[0].startswith(o) for o in only)]
    errors = 0  # consecutive failed calls
    with open(out_path, "w") as out:
        for i, (name, case) in enumerate(cases):
            p = payload(case)
            if dry:
                img = f"image {len(p['imageBase64']) // 1024} KB b64" if "imageBase64" in p else "no image"
                print(f"[{i + 1}/{len(cases)}] {name}: {p['mode']}, {img}, protocol {len(p.get('protocol', ''))} chars")
                continue
            if i:
                time.sleep(SPACING)
            s, d, t = call(p)
            if s == 429 and "busy" in str(d.get("error")):
                time.sleep(60)
                s, d, t = call(p)
            out.write(json.dumps({"case": name, "status": s, "seconds": round(t, 1), "result": d}) + "\n")
            out.flush()
            print(f"[{i + 1}/{len(cases)}] {name}: {s} {d.get('risk_level') or d.get('failure_category') or d.get('error')}", flush=True)
            if s == 429 and "daily" in str(d.get("error")):
                print("STOPPED: daily limit reached", flush=True)
                break
            errors = errors + 1 if s != 200 else 0
            if errors >= 2:  # server or AI problem: don't burn the rest of the day's limit
                print("STOPPED: two failed calls in a row - check the server before re-running", flush=True)
                break
    print("DONE", flush=True)


main()
