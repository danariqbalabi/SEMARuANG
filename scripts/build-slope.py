"""Grid lereng dari DEMNAS (metode Horn) -> public/data/slope/{x_y}.json + manifest.json

Pakai: python scripts/build-slope.py
Masukan: scripts/.cache/demnas/DEMNAS_*.tif (unduh dari tanahair.indonesia.go.id/demnas)
Keluaran: tile 0.05 derajat, sel 2x sel DEM (~16,7 m), nilai = persen x 10 (bulat), nodata = -1.
Butuh: numpy, tifffile
"""
import glob, json, math, os, re
import numpy as np
import tifffile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IN = os.path.join(ROOT, "scripts", ".cache", "demnas")
OUT = os.path.join(ROOT, "public", "data", "slope")
TILE_DEG = 0.05
SCALE = 10
NODATA = -1
# wilayah Kota Semarang + margin (sama dengan BBOX_SEMARANG di server)
W, E, S, N = 110.2, 110.6, -7.2, -6.9

# --- mosaik ------------------------------------------------------------
tifs = []
for f in sorted(glob.glob(os.path.join(IN, "DEMNAS_*.tif"))):
    t = tifffile.TiffFile(f)
    p = t.pages[0]
    tp = p.tags["ModelTiepointTag"].value
    ps = p.tags["ModelPixelScaleTag"].value[0]
    tifs.append((f, tp[3], tp[4], ps, p.shape))  # lng kiri, lat atas

ps = tifs[0][3]
lng0 = min(t[1] for t in tifs)
lat0 = max(t[2] for t in tifs)
# potong ke jendela Semarang + 1 sel penyangga
c0, c1 = int((W - lng0) / ps) - 2, int((E - lng0) / ps) + 3
r0, r1 = int((lat0 - N) / ps) - 2, int((lat0 - S) / ps) + 3
mos = np.full((r1 - r0, c1 - c0), np.nan, dtype=np.float32)
for f, lg, lt, _, shp in tifs:
    tc, tr = round((lg - lng0) / ps), round((lat0 - lt) / ps)
    a, b = max(tc, c0), min(tc + shp[1], c1)
    u, d = max(tr, r0), min(tr + shp[0], r1)
    if a >= b or u >= d:
        continue
    arr = tifffile.imread(f)
    mos[u - r0:d - r0, a - c0:b - c0] = arr[u - tr:d - tr, a - tc:b - tc]
    print("pakai", os.path.basename(f))
mos[mos < -100] = np.nan
print("mosaik", mos.shape, "nan%", round(float(np.isnan(mos).mean()) * 100, 2), "z", np.nanmin(mos), np.nanmax(mos))

# --- Horn --------------------------------------------------------------
lat_rows = lat0 - (np.arange(mos.shape[0]) + r0 + 0.5) * ps
dy = ps * 110574.0
dx = ps * 111320.0 * np.cos(np.radians(lat_rows))[:, None]
z = np.pad(mos, 1, mode="edge")
a, b, c = z[:-2, :-2], z[:-2, 1:-1], z[:-2, 2:]
d, f_ = z[1:-1, :-2], z[1:-1, 2:]
g, h, i = z[2:, :-2], z[2:, 1:-1], z[2:, 2:]
dzdx = ((c + 2 * f_ + i) - (a + 2 * d + g)) / (8 * dx)
dzdy = ((g + 2 * h + i) - (a + 2 * b + c)) / (8 * dy)  # selatan - utara; tanda tidak penting
slope = 100 * np.sqrt(dzdx ** 2 + dzdy ** 2)
print("lereng % : median", round(float(np.nanmedian(slope)), 1), "p95", round(float(np.nanpercentile(slope, 95)), 1), "maks", round(float(np.nanmax(slope)), 1))

# rata-rata blok 2x2 -> sel ~16,7 m
H, Wd = (slope.shape[0] // 2) * 2, (slope.shape[1] // 2) * 2
blk = slope[:H, :Wd].reshape(H // 2, 2, Wd // 2, 2)
with np.errstate(all="ignore"):
    kasar = np.nanmean(blk, axis=(1, 3))
cell = ps * 2
glng0 = lng0 + c0 * ps
glat0 = lat0 - r0 * ps

# --- tile ----------------------------------------------------------------
os.makedirs(OUT, exist_ok=True)
for old in glob.glob(os.path.join(OUT, "*.json")):
    os.remove(old)
cols = math.ceil(TILE_DEG / cell)
tiles = []
for tx in range(math.floor(W / TILE_DEG), math.ceil(E / TILE_DEG)):
    for ty in range(math.floor(S / TILE_DEG), math.ceil(N / TILE_DEG)):
        o_lng, o_lat = tx * TILE_DEG, (ty + 1) * TILE_DEG
        data = np.full((cols, cols), NODATA, dtype=np.int32)
        cc = np.floor((o_lng + (np.arange(cols) + 0.5) * cell - glng0) / cell).astype(int)
        rr = np.floor((glat0 - (o_lat - (np.arange(cols) + 0.5) * cell)) / cell).astype(int)
        okc = (cc >= 0) & (cc < kasar.shape[1])
        okr = (rr >= 0) & (rr < kasar.shape[0])
        sub = np.full((cols, cols), np.nan)
        sub[np.ix_(okr, okc)] = kasar[np.ix_(rr[okr], cc[okc])]
        valid = ~np.isnan(sub)
        if not valid.any():
            continue
        data[valid] = np.minimum(np.round(sub[valid] * SCALE), 9990).astype(np.int32)
        tid = f"{tx}_{ty}"
        tiles.append(tid)
        with open(os.path.join(OUT, f"{tid}.json"), "w") as fh:
            json.dump({"id": tid, "origin_lng": o_lng, "origin_lat": o_lat, "cell_deg": cell, "cols": cols, "rows": cols,
                       "scale": SCALE, "nodata": NODATA, "data": data.flatten().tolist()}, fh, separators=(",", ":"))
with open(os.path.join(OUT, "manifest.json"), "w") as fh:
    json.dump({"tile_deg": TILE_DEG, "tiles": sorted(tiles),
               "sumber": "DEMNAS BIG (resolusi ~8 m), metode Horn, sel ~16,7 m; diolah SEMARuANG"}, fh, indent=1)
tot = sum(os.path.getsize(p) for p in glob.glob(os.path.join(OUT, "*.json")))
print(len(tiles), "tile,", round(tot / 1e6, 1), "MB")
