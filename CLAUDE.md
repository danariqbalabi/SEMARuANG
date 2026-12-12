# SEMARuANG — konteks proyek untuk Claude Code

Platform web transparansi dan akuntabilitas perizinan bangunan (PBG) dan tata ruang Kota Semarang. Dibuat untuk **Techcomfest 2027 — Web Application Competition** (UKM PCC, Politeknik Negeri Semarang), **Subtema 1: Smart Governance & Public Service** (SDG 16.5, 16.6, 16.7). Tujuan: menang.

Baca dulu sebelum mengerjakan apa pun:
- `docs/PRD.md` — produk, fitur M1–M9, spesifikasi mesin (rumus, aturan, tabel), seed data, arsitektur, risiko.
- `docs/WBS.md` — pembagian peran, aturan integrasi, endpoint, 50 task dengan PIC, tanggal, dependensi, kriteria selesai.
- `docs/VIDEO-DAN-QNA.md` — storyboard video 4 menit dan jawaban tanya juri.
- `docs/DECISIONS.md` — keputusan final dan alasannya.

## Tim
- **Danar**: backend, mesin aturan (`packages/engine`), data, Supabase, hash chain, checkpoint, README, naskah.
- **Kwien**: frontend, peta, UI, video (rekam dan edit).
- Kerjakan task berdasarkan ID di `docs/WBS.md` (mis. "kerjakan 3.2"). Cek kolom "Bergantung pada" dan "Selesai jika".

## Penilaian lomba (pengarah prioritas)
Fungsionalitas dan kinerja 30%, kesesuaian tema dan solusi 25%, UI/UX 25%, video demo 20%.

## Batas waktu
- Feature freeze 17 Des 2026 12.00; submit ditargetkan 18 Des 17.00; batas resmi 18 Des 23.59 WIB.
- Urutan pemotongan bila waktu mepet: M9 (AI), M8 (dashboard instansi), mode kumulatif M7, lalu blur foto otomatis.

## Aturan keras (jangan dilanggar)
1. **Status ditentukan aturan deterministik**, tidak pernah oleh AI. AI (M9, P2) hanya merangkum dan wajib berlabel "dibantu AI".
2. **Bahasa selalu "indikasi yang perlu diverifikasi instansi"**, jangan "pelanggaran pasti" atau "korupsi".
3. **Data seed fiktif**: nama dan lokasi proyek rekaan, koordinat digeser. Banner "Dataset simulasi" harus tampil. Jangan tautkan ke bangunan atau orang nyata.
4. **Nilai bertanda `[cek]` di PRD belum diverifikasi** ke dokumen resmi. Jangan mengarang angka; tulis sumbernya di tabel aturan (task 2.5) atau biarkan `[cek]`.
5. **Jangan ubah rumus atau angka di PRD bagian "Spesifikasi mesin"** tanpa konfirmasi Danar. Sempadan mengikuti Permen PUPR 28/PRT/M/2015 per ruas (bukan angka tetap 15 m). Lereng memakai grid DEMNAS; cadangan Open-Meteo hanya dengan sampel ≥ 100 m dan berlabel "indikasi kasar".
6. **Kontrak tipe** ada di `packages/engine/types.ts`, milik Danar. Frontend mengusulkan perubahan lewat PR.
7. **Karya orisinal**: tanpa template atau website builder. Pemakaian AI harus diungkap di README, dan setiap anggota harus bisa menjelaskan kodenya.
8. Tanpa login untuk mode tamu; peran Dinas dan Pengembang lewat role switcher demo.

## Stack
Monorepo GitHub publik: Next.js (App Router) + TypeScript + Tailwind; react-leaflet + @turf/turf; Recharts; Supabase (Postgres + Storage, RLS); `@noble/ed25519` dan Web Crypto; deploy Vercel. Frontend memakai mock (MSW + JSON seed) sampai API siap.

Struktur target: `apps/web`, `packages/engine`, `supabase`, `scripts`, `docs`, `public/data`.

## Konvensi kerja
- Setiap PR ke `main` lolos lint dan build, lalu ter-deploy ke preview Vercel.
- Mesin aturan = TypeScript murni dengan unit test; lima kasus seed (A–E) harus menghasilkan status sesuai tabel seed di PRD.
- Perhitungan aturan jalan di browser; server hanya menyimpan laporan, menjaga rantai log, menandatangani checkpoint.
- Batasan yang harus tertulis di README dan footer: registri PBG adalah sandbox (SIMBG tanpa API publik); status = indikasi bukan putusan hukum; simulator hidrologi edukatif; log hanya terlindungi anchor sampai checkpoint terakhir.
- Komunikasi dengan tim: bahasa Indonesia santai, ringkas, praktis.
