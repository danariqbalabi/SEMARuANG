# Sumber aturan dan status verifikasi (task 2.5)

Dibaca langsung dari dokumen resmi pada 13 Des 2026. Nilai yang belum bersumber ditandai **[cek]** dan tidak boleh dipresentasikan sebagai fakta hukum.

| Aturan di mesin | Nilai | Sumber | Status |
|---|---|---|---|
| Garis sempadan sungai (perkotaan) | bertanggul 3 m; tidak bertanggul 10/15/30 m menurut kedalaman | Permen PUPR 28/PRT/M/2015 | Terverifikasi |
| Lereng sebagai kawasan lindung | ≥ 40% | Perda Kota Semarang 14/2011 (RTRW) Pasal 59 ayat (1): "di atas 40%" fungsi lindung/resapan air. Keppres 32/1990 Pasal 8 huruf b: "40% atau lebih" (kriteria hutan lindung) | Terverifikasi. Perbedaan batas persis 40,0%: RTRW Semarang pakai "di atas", Keppres "atau lebih"; mesin memakai ≥ 40 (tidak berdampak pada A–E) |
| Rumus retribusi PBG | Nr = LLt × (Ilo × SHST) × It × Ibg; It = If × Σ(bp × Ip) × Fm | Perda Kota Semarang 10/2023 sebagaimana diubah Perda 4/2025, Lampiran III angka 1 huruf A | Terverifikasi (tes mereproduksi 2 contoh di lampiran) |
| SHST | Rp 6.020.000 /m² | Perda 4/2025 Lampiran III angka 1 huruf B (contoh di lampiran masih memakai Rp 5.340.000) | Terverifikasi |
| Indeks lokalitas | 0,5% | Lampiran III huruf C | Terverifikasi |
| Indeks fungsi | hunian 0,15 (< 100 m²) / 0,17; usaha 0,7; campuran 0,6 (< 500 m²) / 0,8 | Lampiran III huruf D | Terverifikasi. Tabel salah ketik soal "dan > 2 lantai"; mesin memakai batas luas saja |
| Bobot dan indeks parameter | kompleksitas 0,3 (1/2), permanensi 0,2 (1/2), ketinggian 0,5 × KL | Lampiran III huruf D | Terverifikasi |
| Koefisien jumlah lantai (KL) | 1 lantai = 1; 2 = 1,09; … 60 = 1,862 | Lampiran III huruf F | Terverifikasi |
| Alur dan dokumen PBG | pendaftaran SIMBG → pemeriksaan standar teknis → pernyataan pemenuhan standar teknis; konsultasi tanpa biaya; data pemohon, data bangunan, dokumen rencana teknis (arsitektur, struktur, MEP) | PP 16/2021 Pasal 253 ayat (7)–(10), Pasal 255 ayat (1) | Terverifikasi |
| Lama konsultasi perencanaan | TPA maks 28 hari kerja (≤ 5 kali periksa); rumah tinggal tunggal 1 lantai ≤ 72 m² / 2 lantai ≤ 90 m² oleh TPT maks 5 hari kerja | PP 16/2021 Pasal 254 ayat (3), (8); Pasal 257 ayat (1) | Terverifikasi |
| KKPR | rumah tinggal (nonberusaha): konfirmasi/persetujuan KKPR, konfirmasi berdasarkan RDTR; usaha: persyaratan dasar | PP 21/2021 Pasal 116–118; PP 28/2025 Pasal 12 ayat (1) huruf a | Terverifikasi |
| NIB | wajib untuk setiap pelaku usaha | PP 28/2025 Pasal 206 ayat (1), (4) | Terverifikasi |
| Dokumen lingkungan | persetujuan lingkungan lewat Amdal, UKL-UPL, atau SPPL sesuai dampak | PP 28/2025 Pasal 12 ayat (1) huruf b, Pasal 78 ayat (2)–(3) | Terverifikasi |
| Koefisien limpasan C (0,90 / 0,25) | 0,90 kedap, 0,25 lolos air | SNI 2415:2016 (berbayar di BSN, tidak ada versi gratis resmi) | **[cek]**, nilai edukatif |
| Batas luas metode rasional | 2,5 km² | SNI 2415:2016 | **[cek]** (literatur sekunder menyebut < 300 ha; teks SNI berbayar di BSN, belum terbaca) |
| KDB maksimum per zona | nilai contoh: R-1 75%, K-1 60%, RB-1 40%, RS-1 20%, PL-1 0% | Pembanding resmi: Perwal Kota Semarang 2/2024 RDTR Kecamatan Tugu, Pasal 39 + lampiran KDB: R-1 dan K-1 60%, BA 0%, RTH 10–30%, HK 80%. RDTR Banyumanik/Tembalang masih rancangan (FGD KLHS Sept 2025), belum ditemukan berlaku | **[cek]**, zona sengaja SIMULASI. K-1 cocok dengan Tugu; R-1 demo (75%) lebih longgar dari Tugu (60%). Menurunkan R-1 ke 60% akan mengubah status seed C, jadi tunggu keputusan |
| Hujan rencana R24 | periode ulang 2/5/10/25 th = 100/143/171/207 mm (default 10 th); `HUJAN_RENCANA` di rules.ts | Estimasi: Gumbel dari maksimum tahunan ERA5 (Open-Meteo) 2010–2025 × rasio 1,37 (total bulanan BMKG stasiun 96835 dan 96839, Jan 2025–Nov 2026, `docs/data-sumber/`). Reproduksi: `scripts/hitung-r24.py` | **[cek]**, indikasi kasar. ERA5 meremehkan hujan Semarang 32–42%; ganti dengan data harian BMKG bila ada |

## Catatan
- Perda 4/2025 (diundangkan 18 Juni 2025) mengganti Lampiran I, II, dan III Perda 10/2023. Tarif PBG ada di Lampiran III angka 1 dan **dicek langsung ke teks Perda 4/2025**: SHST, Ilo, tabel It, Ibg, dan koefisien lantai identik dengan versi 2023.
- Retribusi memakai asumsi default: kompleksitas sederhana, permanen, kepemilikan perorangan/badan usaha, bangunan baru (Ibg = 1). Prasarana bangunan gedung (pagar, sumur resapan, dll.) belum dihitung mesin.
- Untuk pelaku usaha, PBG diajukan lewat Sistem OSS (PP 28/2025 Pasal 106–116): pemeriksaan kebenaran dokumen ≤ 3 hari, pemeriksaan standar teknis ≤ 26 hari. Mesin memakai alur SIMBG (PP 16/2021) untuk semua fungsi.
