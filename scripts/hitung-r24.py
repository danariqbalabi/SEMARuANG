"""Hitung hujan harian maksimum rencana (R24) Semarang. Jalankan: python -I scripts/hitung-r24.py
1. R24 tahunan ERA5 (Open-Meteo archive) 2010-2025 -> Gumbel per periode ulang.
2. Koreksi dengan rasio total bulanan BMKG / ERA5 (Jan 2025 - Nov 2026) dua stasiun.
Hasil = indikasi kasar, bukan data stasiun harian. Ganti dengan data harian BMKG bila ada."""
import json, math, statistics as st, urllib.request as ur

def ambil(a, b):
    u = ("https://archive-api.open-meteo.com/v1/archive?latitude=-6.98&longitude=110.38"
         f"&start_date={a}&end_date={b}&daily=precipitation_sum&timezone=Asia%2FBangkok")
    return json.load(ur.urlopen(u))["daily"]

# Total bulanan BMKG (mm), Jan 2025 - Nov 2026. Sumber: dataonline.bmkg.go.id, docs/data-sumber/
KLIM_JATENG_96835 = [368.2,330.8,291.2,140.3,322.1,159.4,46.8,66.6,179.4,327.1,201.8,195.2,628.0,208.3,334.1,237.4,395.1,14.4,0.0,0.2,0.0,88.6,244.3]
AHMAD_YANI_96839 = [418.8,361.0,365.8,131.6,390.3,180.8,56.9,104.9,205.3,313.8,198.2,273.1,577.6,241.2,238.3,299.3,342.5,21.8,7.0,0.2,0.0,66.9,335.8]

d = ambil("2010-01-01", "2025-12-31")
mx = {}
for t, p in zip(d["time"], d["precipitation_sum"]):
    if p is not None: mx[t[:4]] = max(mx.get(t[:4], 0), p)
v = list(mx.values()); m, s = st.mean(v), st.stdev(v)

e = ambil("2025-01-01", "2026-11-30")
tot = sum(p or 0 for p in e["precipitation_sum"])
r1, r2 = sum(KLIM_JATENG_96835) / tot, sum(AHMAD_YANI_96839) / tot
f = (r1 + r2) / 2
print(f"rasio BMKG/ERA5: {r1:.2f} (96835), {r2:.2f} (96839), rata-rata {f:.2f}")
for T in (2, 5, 10, 25):
    k = -(math.sqrt(6) / math.pi) * (0.5772 + math.log(math.log(T / (T - 1))))
    era = m + k * s
    print(f"T={T:>2} th  ERA5 {era:6.1f}  terkoreksi {era * f:6.1f} mm")
