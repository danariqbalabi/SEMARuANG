# WBS dan Jadwal Eksekusi — SEMARuANG

Tim terdiri dari 2 orang: **Danar** (backend, mesin aturan, data, log audit) dan **Kwien** (frontend, peta, UI, video). Total beban sekitar 65 jam per orang (12 Des malam, lalu ±11 jam/hari pada 13–18 Des). Feature freeze 17 Des 12.00, submit ditargetkan 18 Des 17.00 (batas resmi 23.59 WIB). Pendaftaran dilakukan 12 Des karena verifikasi berkas bisa memakan waktu sampai 7 hari.

## Pembagian peran

Mesin aturan ditulis Danar sebagai paket TypeScript murni (`packages/engine`) yang dipanggil langsung oleh UI Kwien, jadi integrasi terpusat di satu kontrak tipe.

| Area | Danar (backend) | Kwien (frontend) |
| --- | --- | --- |
| Kontrak dan tipe | Pemilik `packages/engine/types.ts` dan daftar endpoint | Konsumen; usul perubahan lewat PR |
| Data | Atribut ruas sungai, grid lereng DEMNAS, tabel aturan, seed | GeoJSON sungai, kecamatan, zona (Overpass, mapshaper) |
| Mesin | Semua rumus M2–M7 dan unit test | — |
| API dan database | Supabase, API lapor, hak jawab, ekspor, hash chain, checkpoint, anchor | — |
| Antarmuka | — | Semua layar, peta, grafik, responsif, aksesibilitas |
| Video dan dokumen | Naskah, voice-over, README | Rekam layar, edit video, subtitle |
| Submit | Unggah dan submit | Tag rilis dan cadangan |

## Aturan integrasi

- Kontrak tipe dan daftar endpoint disepakati 12 Des malam. Kwien memakai mock (MSW + JSON seed) sampai API siap.
- Sinkron 20.00–21.00 setiap 13–15 Des: satu mock diganti dengan API atau engine nyata per hari.
- Setiap PR ke `main` harus lolos lint dan build, lalu ter-deploy otomatis ke preview Vercel.
- Hari integrasi: 16 Des 19.00–22.00 dan 17 Des 08.00–12.00, menjalankan alur demo 1–6 end-to-end.

| Endpoint | Fungsi | Siap dipakai |
| --- | --- | --- |
| `GET /api/projects` | Daftar proyek dan status | 14 Des |
| `GET /api/projects/[id]` | Detail dan riwayat status | 14 Des |
| `GET /api/permits/flagged` | Daftar izin janggal | 15 Des |
| `GET /api/export/[jenis].csv` | Ekspor open data | 15 Des |
| `POST /api/reports` | Kirim laporan, terbitkan kode lacak | 15 Des |
| `GET /api/reports/[kode]` | Lacak status laporan | 15 Des |
| `POST /api/reports/[id]/verify` | Verifikasi oleh dinas | 16 Des |
| `POST /api/replies` | Unggah hak jawab | 16 Des |
| `GET /api/audit/log` dan `/api/audit/checkpoints` | Data verifikasi integritas | 16 Des |
| `POST /api/audit/checkpoint` | Buat, tanda tangani, dan anchor checkpoint (cron) | 16 Des |
| `GET /api/stats/agencies` (P1) | Data dashboard instansi | 17 Des |

## WBS

Status diperbarui 13 Des 2026.

Tanda (P1) = dipotong bila belum selesai saat feature freeze. Jam adalah estimasi kerja efektif.

| ID | Tugas | PIC | Tanggal | Jam | Bergantung pada | Selesai jika | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.1 | Daftar, bayar, unggah berkas (KTM, twibbon, IG) | Danar | 12 Des | 1 | — | Bukti bayar terkirim | Belum |
| 1.2 | Setup monorepo (apps/web, packages/engine, supabase, scripts), lint dan CI | Danar | 12 Des | 2 | — | Repo publik, build hijau | Selesai |
| 1.3 | Setup Next.js, Tailwind, font, token warna; deploy Vercel | Kwien | 12 Des | 2 | 1.2 | URL preview hidup | Sebagian (Next.js, Tailwind, token warna; deploy Vercel belum) |
| 1.4 | Kontrak tipe dan daftar endpoint | Danar, Kwien | 12 Des | 1 | 1.2 | types.ts di-merge | Selesai |
| 1.5 | Wireframe 6 layar | Kwien | 12–13 Des | 3 | — | Disetujui berdua | Belum |
| 2.1 | GeoJSON sungai dan kecamatan (Overpass, mapshaper) | Kwien | 13 Des | 2 | — | < 500 KB per layer | Selesai |
| 2.2 | Poligon zona RDTR dan rawan bencana, berlabel simulasi | Kwien | 13 Des | 2 | — | 3 kelas zona tampil | Selesai (zona SIMULASI) |
| 2.3 | Atribut ruas sungai (bertanggul, kedalaman, offset) | Danar | 13 Des | 1,5 | 2.1 | GS terhitung per ruas | Selesai |
| 2.4 | Grid lereng DEMNAS (Python, metode Horn) ke tile JSON | Danar | 13 Des | 4 | — | Koordinat menghasilkan % lereng | Selesai (48 tile, `scripts/build-slope.py`) |
| 2.5 | Tabel aturan dan verifikasi semua nilai [cek] | Danar | 14–15 Des | 3 | — | Setiap nilai punya sumber | Selesai; 3 nilai tetap [cek] dengan alasan di `docs/SUMBER-ATURAN.md` |
| 2.6 | Lima seed fiktif (proyek, PBG, riwayat status) | Danar | 14 Des | 2 | 2.2, 2.3 | Status sesuai tabel seed | Selesai |
| 3.1 | Skema Supabase, migrasi, RLS | Danar | 13 Des | 3 | 1.2 | Migrasi jalan di produksi | Selesai (cek RLS anon key di 6.1) |
| 3.2 | Mesin zona, sempadan, KDB dan unit test | Danar | 13–14 Des | 4 | 2.3 | Test lulus untuk 5 seed | Selesai |
| 3.3 | Mesin lereng (grid dan cadangan Open-Meteo) | Danar | 14 Des | 2 | 2.4 | Cadangan berlabel kasar | Selesai |
| 3.4 | Skor risiko, aturan status, izin janggal, ketidaksesuaian | Danar | 14 Des | 3 | 3.2, 3.3 | Proyek B dan C terdeteksi | Selesai |
| 3.5 | Mesin pra-cek PBG (checklist, retribusi) | Danar | 15 Des | 2,5 | 2.5, 3.4 | Output menyebut dasar hukum | Selesai |
| 3.6 | Mesin hidrologi (Kirpich, Mononobe, rasional, Manning, kumulatif) | Danar | 15 Des | 2,5 | — | Angka cocok dengan hitung manual | Selesai |
| 3.7 | API proyek, izin janggal, ekspor CSV | Danar | 15 Des | 2 | 3.1, 3.4 | Endpoint dipakai UI | Selesai (route `/api/*` di apps/web) |
| 3.8 | API lapor: kode lacak, klaster 250 m, rate limit, hapus EXIF | Danar | 15 Des | 2 | 3.1 | Laporan masuk dan terlacak | Selesai |
| 3.9 | Status events, hash chain (JCS), SLA | Danar | 16 Des | 3 | 3.1 | Rantai valid dari entri pertama | Selesai |
| 3.10 | Checkpoint Ed25519 dan commit anchor ke GitHub | Danar | 16 Des | 3 | 3.9 | Commit anchor muncul di repo | Kode selesai; commit anchor diverifikasi setelah deploy |
| 3.11 | API verifikasi dinas dan hak jawab | Danar | 16 Des | 2 | 3.9 | Event masuk rantai | Selesai |
| 3.12 | (P1) API statistik instansi | Danar | 17 Des | 1,5 | 3.9 | Selesai sebelum freeze | Selesai |
| 4.1 | Peta, toggle layer, legenda, basemap dan satelit | Kwien | 13 Des | 4 | 1.3, 2.1, 2.2 | Semua layer < 3 detik | Belum |
| 4.2 | Panel hasil audit dan "Cara menghitung" | Kwien | 14 Des | 4 | 1.4, 4.1 | Memakai engine nyata | Belum |
| 4.3 | Gambar poligon tapak dan input luas lahan | Kwien | 14 Des | 2,5 | 4.1 | KDB terukur tampil | Belum |
| 4.4 | Wizard pra-cek PBG dan cetak ringkasan | Kwien | 15 Des | 4 | 4.2, 3.5 | Ringkasan bisa dicetak | Belum |
| 4.5 | Simulator (slider, Recharts, garis 100%, mode kumulatif) | Kwien | 15 Des | 3,5 | 3.6 | Rasio debit tampil | Belum |
| 4.6 | Daftar izin janggal, filter kecamatan, tombol ekspor | Kwien | 14 Des | 2 | 4.2 | Proyek B tampil dengan alasan | Belum |
| 4.7 | Lapor 3 langkah dan halaman lacak | Kwien | 15 Des | 3 | 4.1 | Kode lacak bisa dicek | Belum |
| 4.8 | Role switcher dan portal Dinas/Pengembang | Kwien | 16 Des | 3 | 4.7, 3.11 | Hak jawab Proyek C jalan | Belum |
| 4.9 | UI verifikasi integritas log | Kwien | 16 Des | 2 | 3.10 | Hijau/merah dan link commit | Belum |
| 4.10 | Landing mode tamu, banner simulasi, responsif 375 px, aksesibilitas | Kwien | 14–16 Des | 2,5 | 4.1 | Hasil pertama ≤ 30 detik | Sebagian (landing, banner simulasi, navbar, role switcher) |
| 4.11 | (P1) Dashboard instansi | Kwien | 17 Des | 2 | 3.12 | Selesai sebelum freeze | Belum |
| 5.1 | Sinkron integrasi harian 20.00–21.00 | Danar, Kwien | 13–15 Des | 3 | — | Satu mock diganti per hari | Belum |
| 5.2 | Hari integrasi: alur demo 1–6 end-to-end | Danar, Kwien | 16 Des 19.00 – 17 Des 12.00 | 5 | Semua P0 | Alur 1–6 tanpa error | Belum |
| 5.3 | Feature freeze P0 | Danar, Kwien | 17 Des 12.00 | — | 5.2 | Setelahnya hanya bug fix | Belum |
| 6.1 | Deploy produksi, environment, cek RLS | Danar | 17 Des | 1,5 | 5.3 | URL produksi stabil | Belum |
| 6.2 | QA incognito, 0 error konsol, Lighthouse, mobile | Kwien | 17 Des | 3 | 6.1 | Checklist QA hijau | Belum |
| 6.3 | Uji 5 pengguna dan catat kutipan | Kwien | 17 Des | 2,5 | 6.1 | 5 sesi tercatat | Belum |
| 6.4 | Perbaikan bug | Danar, Kwien | 17 Des | 3 | 6.2 | Tidak ada bug kritis | Belum |
| 7.1 | Naskah video dan shot list | Danar | 17 Des | 1,5 | — | Naskah 4 menit final | Belum |
| 7.2 | README (masalah, arsitektur, aturan dan sumber, disclosure AI, cara jalan lokal) | Danar | 17 Des | 2,5 | — | README lengkap di repo | Belum |
| 7.3 | Rekam layar 1080p alur 1–6 | Kwien | 17 Des malam | 2,5 | 5.3, 7.1 | Semua shot terekam | Belum |
| 7.4 | Voice-over dan intro berita | Danar | 17 Des malam | 1,5 | 7.1 | Audio jernih | Belum |
| 7.5 | Edit video, subtitle, ekspor 1080p | Kwien | 18 Des | 4 | 7.3, 7.4 | Durasi 3,5–4 menit | Belum |
| 7.6 | Latihan penjelasan kode | Danar, Kwien | 18 Des | 1,5 | — | Tiap orang bisa jelaskan modul pasangannya | Belum |
| 8.1 | Unggah video (akses publik), cek repo dan link di incognito | Danar | 18 Des | 1 | 7.5 | Tiga link terbuka publik | Belum |
| 8.2 | Submit di techcomfest.ukmpcc.org | Danar | 18 Des 17.00 | 0,5 | 8.1 | Konfirmasi submit diterima | Belum |
| 8.3 | Tag rilis v1.0-submit dan cadangan video | Kwien | 18 Des | 0,5 | 8.2 | Tag dan cadangan ada | Belum |

## Jadwal harian dan titik integrasi

| Tanggal | Danar | Kwien | Titik integrasi |
| --- | --- | --- | --- |
| 12 Des (malam) | Daftar dan bayar; monorepo; kontrak tipe | Setup Next.js dan deploy Vercel; kontrak tipe; mulai wireframe | Kontrak tipe disepakati |
| 13 Des | Skema Supabase; atribut sungai; grid lereng DEMNAS; mulai mesin zona, sempadan, KDB | Selesaikan wireframe; GeoJSON sungai dan zona; peta dan layer | 20.00: peta memuat GeoJSON final |
| 14 Des | Mesin lereng, skor, status, izin janggal; seed; tabel aturan | Panel hasil; poligon tapak; daftar izin janggal; landing mode tamu | 20.00: panel hasil memakai engine nyata |
| 15 Des | Mesin pra-cek dan hidrologi; API proyek, ekspor, lapor | Wizard pra-cek; simulator; lapor 3 langkah | 20.00: mock proyek dan lapor diganti API |
| 16 Des | Hash chain dan SLA; checkpoint Ed25519 dan anchor; API hak jawab | Role switcher dan hak jawab; UI verifikasi log; responsif | 19.00–22.00: hari integrasi I |
| 17 Des | Integrasi II dan bug fix; deploy produksi; naskah; README; voice-over malam | Integrasi II dan bug fix; QA; uji 5 pengguna; rekam layar malam | 12.00: feature freeze |
| 18 Des | Review video; cek link dan repo; latihan; submit | Edit video dan subtitle; tag rilis; latihan | 17.00: submit (batas akhir 23.59) |
