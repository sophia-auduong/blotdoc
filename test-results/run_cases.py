"""Text-only troubleshoot and protocol-review tests (no images).
Usage: python3 -I run_cases.py <protocols_dir> <out.jsonl>"""
import json, sys, time, urllib.request, urllib.error

P, OUT = sys.argv[1], sys.argv[2]
API = "http://localhost:3000/api/analyze"
SPACING = 65

def proto(name):
    return open(f"{P}/{name}").read()

CASES = [
    ("B1 hot run, text only", {"mode": "troubleshoot", "protocol": proto("text-only-hot-run.txt"),
        "symptom": "Bands curved and distorted, worse in the middle lanes"}),
    ("B2 faint target, control fine", {"mode": "troubleshoot",
        "symptom": "Faint bands",
        "bandInfo": "GAPDH loading control 37 kDa strong and even; target bands faint (target not named)"}),
    ("C1 correct protocol", {"mode": "review", "protocol": proto("correct-protocol.txt")}),
    ("C2 pAKT planted errors", {"mode": "review", "protocol": proto("pakt-planted-errors.txt")}),
    ("C3 fluorescent two-color", {"mode": "review", "protocol": proto("fluorescent-two-color.txt")}),
    ("C4 small protein on 0.45", {"mode": "review", "protocol": proto("small-protein-045.txt")}),
    ("C5 species mismatch", {"mode": "review", "protocol": proto("species-mismatch.txt")}),
    ("C6 control only", {"mode": "review", "protocol": proto("control-only.txt"),
        "bandInfo": "Loading control GAPDH 37 kDa; target not disclosed"}),
]

def call(payload):
    req = urllib.request.Request(API, data=json.dumps(payload).encode(),
                                 headers={"Content-Type": "application/json"})
    t0 = time.time()
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.load(r), time.time() - t0
    except urllib.error.HTTPError as e:
        return e.code, json.load(e), time.time() - t0

with open(OUT, "w") as out:
    for i, (name, payload) in enumerate(CASES):
        if i:
            time.sleep(SPACING)
        status, data, secs = call(payload)
        out.write(json.dumps({"case": name, "status": status, "seconds": round(secs, 1), "result": data}) + "\n")
        out.flush()
        print(f"[{i + 1}/{len(CASES)}] {name}: {status} {data.get('risk_level') or data.get('failure_category') or data.get('error')} ({secs:.1f}s)", flush=True)
print("DONE", flush=True)
