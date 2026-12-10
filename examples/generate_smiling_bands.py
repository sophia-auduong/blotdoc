"""Synthetic Western blot: smiling bands (gel ran hot). Pure Python, no dependencies.
Dark bands on a light membrane, like an ECL film / imager export."""
import math, random, struct, sys, zlib

random.seed(7)
W, H = 760, 460
LANES = 9                     # lane 0 = ladder, lanes 1-8 = samples
margin_x, top = 70, 60
lane_w = (W - 2 * margin_x) / LANES
band_half_w = lane_w * 0.36

# membrane: light grey with a faint uneven wash
img = [[0.0] * W for _ in range(H)]

def smile(x):
    """Vertical offset: edge lanes run slower (higher), centre lanes faster (lower)."""
    c = (x - W / 2) / (W / 2 - margin_x)
    return 26 * (1 - c * c)           # centre bands ~26 px lower than edges

def add_band(cx, y0, strength, thick, curved=True):
    for x in range(int(cx - band_half_w - 6), int(cx + band_half_w + 7)):
        if not 0 <= x < W: continue
        # soft lane edges
        dx = abs(x - cx) / band_half_w
        edge = 1.0 if dx < 0.85 else max(0.0, 1 - (dx - 0.85) / 0.25)
        # each band also curves slightly within its lane (smile inside the lane)
        yc = y0 + (smile(x) if curved else 0) + 4 * dx * dx * (-1)
        for y in range(int(yc - thick * 3), int(yc + thick * 3) + 1):
            if 0 <= y < H:
                img[y][x] += strength * edge * math.exp(-((y - yc) / thick) ** 2)

# ladder (lane 0): thin, evenly spaced marker bands, also smiling slightly at the edge
ladder_y = [95, 135, 175, 220, 270, 330, 395]
lx = margin_x + lane_w * 0.5
for y in ladder_y:
    add_band(lx, y, 0.55, 2.6)

# samples: target ~ two-thirds down, loading control near the top
for i in range(1, LANES):
    cx = margin_x + lane_w * (i + 0.5)
    load = 0.9 + random.uniform(-0.06, 0.06)
    add_band(cx, 128, 0.85 * load, 5.0)                    # loading control (~ high MW)
    add_band(cx, 262, (0.55 + 0.25 * (i % 2)) * load, 5.5)  # target, mild biological variation

pixels = bytearray()
for y in range(H):
    pixels.append(0)                                        # PNG filter: none
    for x in range(W):
        bg = 0.10 + 0.03 * math.sin(x / 140) + 0.02 * (y / H)
        v = img[y][x] + bg + random.gauss(0, 0.018)
        v = 1 - min(1, max(0, v))                           # dark signal on light membrane
        pixels.append(int(v * 255))

def chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", W, H, 8, 0, 0, 0, 0)) \
    + chunk(b"IDAT", zlib.compress(bytes(pixels), 9)) + chunk(b"IEND", b"")
open(sys.argv[1], "wb").write(png)
print("wrote", sys.argv[1], len(png), "bytes")
