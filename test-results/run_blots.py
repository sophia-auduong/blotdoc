"""Baseline troubleshoot test: each blot image-only, then image + neutral symptom.
Usage: python3 -I run_blots.py <imgs_dir> <out.jsonl>
Calls the local dev server about once a minute (Groq free-tier limits)."""
import base64, json, sys, time, urllib.request, urllib.error

IMGS, OUT = sys.argv[1], sys.argv[2]
API = "http://localhost:3000/api/analyze"
SPACING = 65

TESTS = [
    ("uneven-transfer", "Some lanes much fainter than others",
     "Top bands = vinculin loading control ~124 kDa; lower bands = target"),
    ("misshapen-bands", "Bands in the right-hand lanes are distorted and droop", ""),
    ("high-background", "Whole membrane is dark and hazy, bands hard to see", ""),
    ("oversaturated", "Top bands are solid black blobs", ""),
    ("smiling-bands", "Bands are curved into U shapes", ""),
    ("weak-signal", "Bands are pale and low contrast", ""),
    ("nonspecific-background", "Extra bands below the main band, with dark streaks and blotches", ""),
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


runs = []
for name, symptom, band in TESTS:
    img = base64.b64encode(open(f"{IMGS}/{name}.jpg", "rb").read()).decode()
    runs.append((name, "image only", {"mode": "troubleshoot", "imageBase64": img, "mimeType": "image/jpeg"}))
    runs.append((name, "image + symptom", {"mode": "troubleshoot", "imageBase64": img, "mimeType": "image/jpeg",
                                            "symptom": symptom, "bandInfo": band}))

with open(OUT, "w") as out:
    for i, (name, variant, payload) in enumerate(runs):
        if i:
            time.sleep(SPACING)
        status, data, secs = call(payload)
        if status == 429:  # busy: wait and retry once
            time.sleep(60)
            status, data, secs = call(payload)
        out.write(json.dumps({"image": name, "variant": variant, "status": status, "seconds": round(secs, 1), "result": data}) + "\n")
        out.flush()
        print(f"[{i + 1}/{len(runs)}] {name} / {variant}: {status} "
              f"{data.get('failure_category') or data.get('error')} ({secs:.1f}s)", flush=True)
print("DONE", flush=True)
