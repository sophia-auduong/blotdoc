"""Targeted re-test after fixes. Usage: python3 -I run_retest.py <imgs_dir> <protocols_dir> <out.jsonl>"""
import base64, json, sys, time, urllib.request, urllib.error
IMGS, P, OUT = sys.argv[1:4]
API = "http://localhost:3000/api/analyze"
def proto(n): return open(f"{P}/{n}").read()
def img(n): return {"mode": "troubleshoot", "imageBase64": base64.b64encode(open(f"{IMGS}/{n}.jpg", "rb").read()).decode(), "mimeType": "image/jpeg"}
CASES = [
    ("C1 correct protocol", {"mode": "review", "protocol": proto("correct-protocol.txt")}),
    ("B1 hot run, text only", {"mode": "troubleshoot", "protocol": proto("text-only-hot-run.txt"),
        "symptom": "Bands curved and distorted, worse in the middle lanes"}),
    ("C5 species mismatch", {"mode": "review", "protocol": proto("species-mismatch.txt")}),
] + [(f"{n} / image only", img(n)) for n in ["smiling-bands", "misshapen-bands", "weak-signal", "nonspecific-background", "uneven-transfer"]]
def call(p):
    req = urllib.request.Request(API, data=json.dumps(p).encode(), headers={"Content-Type": "application/json"})
    t0 = time.time()
    try:
        with urllib.request.urlopen(req, timeout=60) as r: return r.status, json.load(r), time.time() - t0
    except urllib.error.HTTPError as e: return e.code, json.load(e), time.time() - t0
with open(OUT, "w") as out:
    for i, (name, p) in enumerate(CASES):
        if i: time.sleep(65)
        s, d, t = call(p)
        if s == 429 and "busy" in str(d.get("error")): time.sleep(60); s, d, t = call(p)
        out.write(json.dumps({"case": name, "status": s, "seconds": round(t, 1), "result": d}) + "\n"); out.flush()
        print(f"[{i+1}/{len(CASES)}] {name}: {s} {d.get('risk_level') or d.get('failure_category') or d.get('error')}", flush=True)
print("DONE", flush=True)
