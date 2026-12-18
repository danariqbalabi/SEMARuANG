<div align="center">

# SEMARuANG

**Cek izin bangunan dan tata ruang Kota Semarang secara terbuka.**

[Aplikasi](https://semaruang.vercel.app) · [Video demo](https://youtu.be/aZFbXuXZCAk) · [PRD](docs/PRD.md) · [API](docs/API.md) · [Sumber aturan](docs/SUMBER-ATURAN.md)

[![Video demo SEMARuANG](https://img.youtube.com/vi/aZFbXuXZCAk/maxresdefault.jpg)](https://youtu.be/aZFbXuXZCAk)

*Klik gambar untuk menonton video demo (±4 menit).*

</div>

SEMARuANG memeriksa apakah sebuah lokasi atau bangunan sesuai aturan zona, sempadan sungai, kemiringan lereng, dan KDB. Pemeriksaannya memakai mesin aturan deterministik yang rumus dan pasalnya bisa dilihat siapa saja. Laporan warga dan jawaban instansi tercatat di log audit yang tidak bisa diubah diam-diam.

Techcomfest 2027, Web Application Competition. **Subtema 1: Smart Governance & Public Service.** Target SDG 16.5 (mengurangi korupsi dan suap), 16.6 (lembaga efektif, akuntabel, transparan), dan 16.7 (keputusan inklusif dan partisipatif).

> [!IMPORTANT]
> **Dataset simulasi.** Nama dan lokasi proyek adalah rekaan, dan koordinatnya digeser. Status di aplikasi adalah *indikasi yang perlu diverifikasi instansi*, bukan putusan hukum.

## Daftar isi

[Coba dalam 3 menit](#coba-dalam-3-menit-untuk-juri) · [Masalah](#masalah) · [Yang dijawab](#yang-dijawab-semaruang) · [Prinsip](#prinsip) · [Arsitektur](#arsitektur) · [Aturan dan sumber](#aturan-dan-sumber) · [Batasan](#batasan-yang-dinyatakan-terbuka) · [Verifikasi log](#verifikasi-log-audit) · [Jalankan lokal](#menjalankan-secara-lokal) · [Pengungkapan AI](#pengungkapan-penggunaan-ai) · [Tim](#tim)

---

## Coba dalam 3 menit (untuk juri)

Tanpa login. Di beranda, klik **Coba kasus contoh** untuk langsung membuka Proyek A di peta. Bagian **Cara kerja** di beranda memandu enam langkah di bawah. Setelah masuk aplikasi, semua alur bisa dibuka dari dock di bawah layar (**Peta · Pra-cek · Simulator · Lapor · Lacak**, sisanya di **Lainnya**) atau dengan `Ctrl K`. Peran demo (**Warga**, **Dinas**, **Pengembang**) diganti lewat tombol **Peran demo** di header.

| # | Alur | Yang dicoba |
| --- | --- | --- |
| 1 | **Cek satu proyek** · [`/peta`](https://semaruang.vercel.app/peta?proyek=a) | Buka tiap baris hasil untuk melihat "Cara menghitung" dan pasal rujukannya. Klik titik mana pun di Semarang untuk cek bebas, atau gambar tapak bangunan di citra satelit. |
| 2 | **Izin janggal** · [`/izin-janggal`](https://semaruang.vercel.app/izin-janggal) | PBG aktif yang bertentangan dengan aturan keras. Bisa difilter dan diekspor CSV. |
| 3 | **Pra-cek PBG** · [`/pra-cek`](https://semaruang.vercel.app/pra-cek) | Pilih lokasi, isi rencana bangunan, lalu **Cetak ringkasan**: checklist dokumen, tahapan, dan retribusi resmi beserta dasar hukumnya. |
| 4 | **Simulator banjir** · [`/simulator`](https://semaruang.vercel.app/simulator) | Geser KDB dan lihat rasio debit terhadap kapasitas saluran. Coba juga mode **Kumulatif**. |
| 5 | **Lapor → Dinas → hak jawab** · [`/lapor`](https://semaruang.vercel.app/lapor) | Kirim laporan dan simpan kode lacaknya. Ganti peran ke **Dinas** untuk mengambil laporan, memoderasi foto, dan memutuskan kasus. Ganti ke **Pengembang** untuk mengunggah hak jawab. Pantau semuanya di `/lacak/<kode>`. |
| 6 | **Integritas log** · [`/integritas`](https://semaruang.vercel.app/integritas) | Klik **Verifikasi integritas** (hijau), lalu **Coba palsukan satu entri** dan lihat rantainya putus (merah). Simulasi ini hanya mengubah salinan di browser. |

## Masalah

Perizinan bangunan di Semarang sulit diuji publik:

1. **Asimetri informasi.** Warga dan calon pembeli rumah tidak bisa cepat mengecek zona RDTR, garis sempadan, dan status PBG sebuah proyek.
2. **Izin tidak bisa diuji.** Kalau PBG terbit di lokasi yang melanggar zona atau sempadan, tidak ada mekanisme publik untuk menandainya. Di celah inilah maladministrasi dan suap bisa terjadi.
3. **Biaya dan syarat kabur.** Pemohon yang tidak tahu syarat dan retribusi resmi rentan dimintai biaya tidak resmi.
4. **Tindak lanjut tanpa jejak.** Laporan warga dan respons instansi tidak terdokumentasi terbuka.

Dampaknya nyata. Banjir berulang di Meteseh, Tembalang terjadi pada 6 Januari 2023 (tanggul Sungai Babon jebol, dua orang meninggal), 11 Desember 2024, dan 14 Desember 2025. Sekarang Pemkot menyiapkan relokasi warga Perumahan Dinar Indah. Sumber berita ada di [docs/PRD.md](docs/PRD.md#masalah-dan-bukti).

## Yang dijawab SEMARuANG

| Kata kunci subtema | Fitur |
| --- | --- |
| Transparansi | Peta audit publik, mesin cek kepatuhan dengan panel "Cara menghitung", ekspor open data CSV |
| Akuntabilitas | Status bertingkat dengan SLA, portal hak jawab, log audit berantai yang di-anchor ke GitHub, statistik kinerja instansi |
| Efisiensi pelayanan publik | Pra-cek PBG mandiri: checklist dokumen sesuai fungsi bangunan, tahapan dan lama layanan, kalkulator retribusi resmi |
| Bersih dari korupsi | Deteksi izin janggal (PBG aktif di lokasi yang melanggar aturan keras), ketidaksesuaian KDB izin vs lapangan, biaya resmi ditampilkan terbuka |

### Modul

| Modul | Isi |
| --- | --- |
| M1 Peta audit publik | Zona, koridor sempadan, pin proyek berwarna status, klaster laporan; tanpa login |
| M2 Mesin cek kepatuhan | Empat pemeriksaan (zona, sempadan per ruas, lereng, KDB), skor risiko 0–100, status tegas, pasal per pemeriksaan |
| M3 Pra-cek PBG | Kelayakan awal, potensi penolakan beserta cara memperbaiki, checklist dokumen, tahapan, estimasi retribusi dengan rumus terbuka |
| M4 Izin janggal | Label *Indikasi Maladministrasi Perizinan* dan *Ketidaksesuaian Izin vs Lapangan* |
| M5 Lapor dan hak jawab | Lapor 3 langkah tanpa login dengan kode lacak; laporan tertaut ke proyek terdekat; klaster 250 m menaikkan status kasus; SLA verifikasi 5 hari kerja; foto tampil setelah moderasi Dinas; hak jawab Dinas/Pengembang |
| M6 Log audit dan open data | Hash chain SHA-256 + checkpoint Ed25519 + anchor commit GitHub; status dan log ditulis dalam satu transaksi; verifikasi di browser; ekspor CSV |
| M7 Simulator hidrologi | Kirpich, Mononobe, metode rasional, Manning, mode kumulatif per daerah tangkapan; berlabel *simulasi edukatif* |
| M8 Statistik instansi | Laporan, ketepatan SLA, waktu tanggap, hak jawab per instansi |

Peran Dinas dan Pengembang dicoba lewat **role switcher demo**, jadi juri tidak perlu login.

## Prinsip

- **Status ditentukan aturan, bukan AI.** Semua status berasal dari aturan deterministik di `packages/engine` yang punya unit test. Tidak ada model AI yang memutuskan status.
- **Setiap angka punya sumber.** Setiap pemeriksaan menampilkan dasar hukumnya beserta status verifikasinya. Nilai yang belum bisa dibuktikan ke dokumen resmi diberi tanda `[cek]`, tidak dikarang.
- **Bahasa indikasi.** Aplikasi menulis "indikasi yang perlu diverifikasi instansi", tidak pernah "pelanggaran pasti" atau "korupsi".

## Arsitektur

```
Browser (Next.js)                     Server (route /api di Next.js)       Luar
┌─────────────────────────────┐      ┌───────────────────────────┐      ┌──────────────┐
│ Peta, panel, wizard, grafik │      │ packages/server           │      │ Supabase     │
│ packages/engine (TS murni)  │─────▶│  simpan laporan, hak jawab│─────▶│ Postgres+RLS │
│  zona, sempadan, lereng,    │      │  rantai hash status       │      │ Storage foto │
│  KDB, skor, pra-cek,        │      │  checkpoint Ed25519       │─────▶│ GitHub repo  │
│  hidrologi, verifikasi log  │      │  cron harian              │      │ audit-anchors│
└─────────────────────────────┘      └───────────────────────────┘      └──────────────┘
          ▲ public/data: GeoJSON sungai, kecamatan, zona; grid lereng DEMNAS (tile JSON)
```

- **Perhitungan aturan jalan di browser**, jadi cepat dan bisa diaudit. Server hanya menyimpan laporan, menjaga rantai log, dan menandatangani checkpoint.
- **Stack:** Next.js 16 (App Router), TypeScript, Tailwind; react-leaflet dan Turf; Recharts; Supabase (Postgres, Storage, RLS); `@noble/ed25519` dan Web Crypto; Vercel (hosting dan cron).

| Folder | Isi |
| --- | --- |
| `apps/web` | Frontend dan route API Next.js |
| `packages/engine` | Mesin aturan, kontrak tipe (`types.ts`), unit test (Vitest) |
| `packages/server` | Handler API independen framework (Supabase service role) |
| `supabase` | Migrasi skema, RLS, seed |
| `scripts` | Pengolah data: OSM, zona, seed, grid lereng DEMNAS, R24, kunci Ed25519, smoke test |
| `public/data` | GeoJSON dan tile lereng yang dimuat browser |
| `docs` | PRD, WBS, keputusan, sumber aturan, API |

Endpoint lengkap ada di [docs/API.md](docs/API.md). Naskah video dan persiapan tanya juri ada di [docs/NASKAH-VIDEO.md](docs/NASKAH-VIDEO.md) dan [docs/VIDEO-DAN-QNA.md](docs/VIDEO-DAN-QNA.md).

## Aturan dan sumber

Rincian lengkap per nilai ada di [docs/SUMBER-ATURAN.md](docs/SUMBER-ATURAN.md). Ringkasannya:

| Aturan | Sumber | Status |
| --- | --- | --- |
| Garis sempadan sungai per ruas (bertanggul / tidak, kedalaman) | Permen PUPR 28/PRT/M/2015 | Terverifikasi |
| Lereng ≥ 40% berfungsi lindung | Perda Kota Semarang 14/2011 (RTRW) Pasal 59 ayat (1); Keppres 32/1990 Pasal 8 huruf b | Terverifikasi |
| Alur, dokumen, dan lama konsultasi PBG | PP 16/2021 Pasal 253–257 | Terverifikasi |
| KKPR, NIB, persetujuan lingkungan | PP 21/2021 Pasal 116–118; PP 28/2025 Pasal 12, 78, 206 | Terverifikasi |
| Retribusi PBG (SHST, indeks, koefisien lantai) | Perda Kota Semarang 10/2023 jo. Perda 4/2025, Lampiran III angka 1 | Terverifikasi; tes mereproduksi contoh di lampiran |
| KDB maksimum per zona | RDTR Kota Semarang; pembanding Perwal 2/2024 RDTR Kecamatan Tugu | `[cek]`. Zona demo SIMULASI, karena RDTR Banyumanik/Tembalang belum ditemukan berlaku |
| Koefisien limpasan, batas metode rasional | SNI 2415:2016 | `[cek]`. Teks SNI berbayar, jadi nilai bersifat edukatif |
| Hujan rencana R24 | ERA5 (Open-Meteo) 2010–2025, dikoreksi total bulanan BMKG stasiun 96835 dan 96839 | `[cek]`, indikasi kasar; skrip `scripts/hitung-r24.py` |
| Kemiringan lereng | DEMNAS BIG 8 m, metode Horn, tile 0,05° | Data; cadangan Open-Meteo berlabel *indikasi kasar* |

## Batasan yang dinyatakan terbuka

- **Registri PBG adalah sandbox.** SIMBG tidak menyediakan API publik, jadi data PBG di aplikasi adalah tiruan dengan skema serupa.
- **Status adalah indikasi**, berbasis data simulasi, bukan putusan hukum. Keputusan tetap di instansi berwenang.
- **Simulator hidrologi bersifat edukatif** dan hanya berlaku untuk daerah tangkapan kecil.
- **Log audit hanya terlindungi sampai checkpoint terakhir.** Entri sesudahnya belum di-anchor. Jendela risikonya sama dengan interval checkpoint (24 jam lewat cron, atau lebih cepat bila dipicu manual).
- **Zona RDTR di demo digambar tangan** (poligon SIMULASI dan buffer 150 m sungai). Batas KDB-nya nilai contoh. Lereng proyek seed dibaca dari grid DEMNAS asli.
- **Peran demo tanpa login** bisa dipakai siapa saja, jadi endpoint tulis dibatasi per IP.

## Verifikasi log audit

Setiap perubahan status dirantai hash: SHA-256 atas JSON kanonik RFC 8785. Kepala rantai ditandatangani Ed25519 sebagai checkpoint, lalu di-commit ke folder `audit-anchors/` di repo ini, sehingga riwayat git menjadi saksi di luar database. Admin database tidak bisa menulis ulang riwayat tanpa ketahuan, karena hash di commit GitHub tidak akan cocok lagi.

Halaman `/integritas` menghitung ulang semua hash di browser dan memeriksa tanda tangan dengan kunci publik di bawah, yang ditanam di kode (`PUBKEY_CHECKPOINT` di `packages/engine/src/audit.ts`). Kunci kiriman server hanya dibandingkan, tidak dipercaya, jadi server yang dibobol tidak bisa menukar kunci diam-diam. Tombol **Coba palsukan satu entri** mengubah satu entri di salinan lokal untuk menunjukkan deteksinya.

Kunci publik penanda tangan checkpoint (Ed25519, hex):

```
ca1d8254b6e887dabf845a751192511efc9da162c8df4195c23a00f32c5e5191
```

## Menjalankan secara lokal

Prasyarat: Node.js ≥ 20 dan project Supabase (gratis cukup).

```bash
git clone https://github.com/danariqbalabi/SEMARuANG.git
cd SEMARuANG
npm install
cp .env.example .env        # isi nilainya, panduan ada di dalam file
npm run keygen              # buat ED25519_PRIVATE_KEY, salin ke .env
```

Siapkan database: jalankan semua `supabase/migrations/*.sql` berurutan, lalu `supabase/seed.sql`, lewat SQL Editor Supabase atau `supabase db push`.

```bash
npm run dev -w @semaruang/web   # http://localhost:3000
npm test                        # unit test mesin aturan
npm run lint && npm run build
```

Perintah lain:

| Perintah | Fungsi |
| --- | --- |
| `npm run data:build` | Bangun ulang GeoJSON, zona simulasi, dan seed |
| `python scripts/build-slope.py` | Bangun ulang tile lereng dari GeoTIFF DEMNAS (unduh manual ke `scripts/.cache/demnas/`) |
| `python -I scripts/hitung-r24.py` | Hitung ulang R24 rencana |
| `npx tsx scripts/smoke-test.mts [--tulis]` | Uji handler API terhadap Supabase sungguhan |

Deploy: Vercel dengan root directory `apps/web`. Isi variabel yang sama seperti `.env`. Checkpoint harian dipicu Vercel Cron (`apps/web/vercel.json`, 07.00 WIB).

## Pengungkapan penggunaan AI

- **Saat pengembangan:** tim memakai **Claude Code (Anthropic)** sebagai asisten. Bantuannya mencakup menulis dan merapikan kode, menyusun unit test, mencari dan membaca dokumen peraturan, serta menyusun dokumentasi. Semua keluaran ditinjau, dijalankan, dan diuji oleh tim. Setiap anggota bisa menjelaskan kode di modulnya.
- **Di dalam aplikasi:** AI **tidak** dipakai untuk menentukan status, skor, atau angka apa pun. Semuanya dari aturan deterministik. Kalau fitur ringkasan bahasa awam (M9) diaktifkan, hasilnya diberi label "dibantu AI" dan hanya merangkum keluaran mesin.
- **Orisinalitas:** tanpa template atau website builder.

## Tim

| Nama | Peran |
| --- | --- |
| Danar | Backend, mesin aturan, data, Supabase, log audit, dokumentasi |
| Kwien | Frontend, peta, UI/UX, video |

## Lisensi data

Data simulasi dan ekspor CSV boleh dipakai ulang dengan menyebut sumber. Data pihak ketiga mengikuti lisensinya masing-masing: OpenStreetMap (ODbL), DEMNAS BIG, ERA5 via Open-Meteo (CC BY 4.0), dan data iklim BMKG.
