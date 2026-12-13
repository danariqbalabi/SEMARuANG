# PRD SEMARuANG — Techcomfest 2027

Dec 12, 2026 · @Danar

## Ringkasan produk

SEMARuANG adalah platform web untuk transparansi dan akuntabilitas perizinan bangunan dan tata ruang Kota Semarang. Platform ini memeriksa apakah sebuah bangunan atau izinnya patuh terhadap aturan zona, sempadan sungai, kemiringan lereng, dan KDB, memakai mesin aturan deterministik yang bisa diaudit siapa saja.

**Kalimat posisi:** Izin bangunan yang tidak transparan membuka celah pelanggaran dan pungli; banjir di Semarang Atas adalah akibatnya. SEMARuANG membuat setiap izin bisa dicek publik, setiap laporan punya jejak, dan setiap jawaban instansi tercatat.

**Subtema:** 1 — Smart Governance & Public Service. Target SDG 16.5 (mengurangi korupsi dan suap), 16.6 (lembaga efektif, akuntabel, transparan), dan 16.7 (pengambilan keputusan yang inklusif dan partisipatif).

| Kata kunci subtema | Fitur yang menjawab |
| --- | --- |
| Transparansi | Peta audit publik, mesin cek kepatuhan, syarat dan retribusi resmi, ekspor open data |
| Akuntabilitas | Status bertingkat dengan SLA, portal hak jawab, log audit berantai yang di-anchor, dashboard kinerja instansi |
| Efisiensi pelayanan publik | Pra-cek PBG mandiri sebelum pengajuan, checklist dokumen otomatis, kalkulator retribusi |
| Bersih dan bebas korupsi | Deteksi izin janggal (PBG terbit di lokasi yang melanggar), ketidaksesuaian izin vs lapangan, transparansi biaya resmi |

**Pembeda utama:** belum ada pesaing Techcomfest 2027 yang menggarap perizinan bangunan. Klaster yang ramai (portal aduan umum, Dana Desa, MBG) dihindari; fitur lapor hanya pelengkap mesin audit.

## Masalah dan bukti

Masalah intinya adalah tata kelola perizinan yang tertutup: warga tidak bisa mengecek apakah sebuah bangunan berizin, apakah izinnya sesuai aturan, dan apa tindak lanjut instansi atas laporan. Banjir berulang di Meteseh, Tembalang, adalah bukti dampaknya.

**Bukti dampak di Semarang Atas**

- 6 Januari 2023: tanggul Sungai Babon jebol, banjir bandang setinggi sekitar 2,5 m menerjang Perumahan Dinar Indah, Meteseh. Dua orang meninggal (Meteseh dan Rowosari) dan sekitar 45 KK di perumahan itu mengungsi ([detikJateng](https://www.detik.com/jateng/berita/d-6503824/petaka-tanggul-jebol-picu-banjir-tewaskan-2-warga-tembalang-semarang), [Republika](https://news.republika.co.id/berita/ro2n9v377/tiga-tewas-dalam-banjir-dan-longsor-di-semarang)).
- 11 Desember 2024: tanggul Kali Tunggu di Meteseh jebol sekitar 20 m dan air masuk ke Perumahan Dahlia ([detikJateng](https://www.detik.com/jateng/berita/d-7682476/banjir-setinggi-dada-di-meteseh-semarang-gegara-tanggul-sungai-jebol)).
- 14 Desember 2025: BPBD Kota Semarang menyebut limpasan Kali Babon kembali masuk ke Dinar Indah setinggi 20 cm ([detikJateng](https://www.detik.com/jateng/berita/d-8259277/hujan-deras-di-semarang-perumahan-dinar-indah-kebanjiran-lagi)).
- Pemkot menyiapkan relokasi warga Dinar Indah karena perumahan itu berada di cekungan dekat aliran Sungai Babon ([ANTARA Jateng](https://jateng.antaranews.com/berita/528153/relokasi-warga-dinar-indah-tidak-lagi-ke-rumah-susun)).

**Celah tata kelola yang diserang**

1. **Asimetri informasi.** Warga dan calon pembeli rumah tidak bisa cepat mengecek zona RDTR, garis sempadan, dan status PBG sebuah proyek.
2. **Izin yang tidak bisa diuji publik.** Jika PBG terbit di lokasi yang melanggar zona atau sempadan, tidak ada mekanisme publik untuk menandainya. Ini celah maladministrasi dan suap.
3. **Biaya dan syarat yang kabur.** Pemohon yang tidak tahu syarat dan retribusi resmi rentan dimintai biaya tidak resmi.
4. **Tindak lanjut tanpa jejak.** Laporan warga dan respons instansi tidak terdokumentasi secara terbuka, sehingga kinerja instansi tidak bisa diukur.

## Pengguna dan user stories

Empat peran dilayani dalam satu aplikasi; peran dipilih lewat role switcher sehingga juri bisa mencoba semuanya tanpa login.

| Peran | Kebutuhan utama | Mode |
| --- | --- | --- |
| Warga dan calon pembeli rumah | Mengecek apakah lokasi atau proyek patuh dan berizin sebelum membeli atau melapor | Tamu, tanpa login |
| Pemohon PBG (warga, pengembang kecil) | Tahu lebih awal apakah rencananya bisa disetujui, syarat apa yang perlu, dan berapa retribusi resminya | Tamu |
| Petugas dinas (perizinan, tata ruang) | Memverifikasi laporan, memberi klarifikasi, memantau SLA | Demo peran Dinas |
| Pengembang | Menggunakan hak jawab: mengunggah PBG sah, kajian drainase, atau revisi | Demo peran Pengembang |

**User stories (P0)**

1. Sebagai warga, saya mengklik satu titik di peta dan dalam 5 detik melihat status patuh, skor risiko, dan pasal yang dilanggar.
2. Sebagai calon pemohon, saya memasukkan lokasi, luas lahan, dan rencana luas lantai dasar, lalu mendapat hasil pra-cek, checklist dokumen, dan estimasi retribusi sebelum mengajukan PBG.
3. Sebagai warga, saya melihat bangunan yang PBG-nya terbit padahal lokasinya melanggar, ditandai sebagai indikasi maladministrasi perizinan yang perlu diverifikasi.
4. Sebagai warga, saya melaporkan dugaan pelanggaran dalam 3 langkah tanpa login dan melacak statusnya dengan kode lacak.
5. Sebagai petugas dinas, saya memverifikasi laporan dan memberi klarifikasi sebelum SLA habis.
6. Sebagai pengembang, saya mengunggah bukti izin sah agar status proyek saya dikoreksi secara adil.
7. Sebagai siapa pun, saya memverifikasi bahwa riwayat status tidak dimanipulasi dan mengunduh datanya sebagai CSV.

**User stories (P1)**

1. Sebagai warga, saya melihat dashboard kinerja instansi: ketepatan SLA dan waktu tanggap rata-rata.
2. Sebagai perencana, saya menyimulasikan dampak alih fungsi lahan terhadap kapasitas saluran hilir.

## Tujuan dan metrik keberhasilan

Tujuan lomba: masuk 10 besar dan juara dengan skor tinggi di keempat kriteria rubrik. Metrik produk disusun agar setiap kriteria punya bukti yang bisa ditunjukkan di demo.

| Kriteria rubrik (bobot) | Target yang bisa dibuktikan |
| --- | --- |
| Fungsionalitas dan kinerja (30%) | 5 kasus seed berjalan end-to-end; 0 error konsol di mode incognito; hasil cek kepatuhan < 2 detik; Lighthouse performance ≥ 85 di desktop |
| Kesesuaian tema dan solusi (25%) | Keempat kata kunci subtema dijawab fitur eksplisit (tabel di Ringkasan); setiap aturan menyebut dasar regulasinya |
| UI/UX dan estetika (25%) | Juri sampai ke hasil audit pertama dalam ≤ 30 detik tanpa login; layout responsif sampai 375 px; kontras teks lolos WCAG AA |
| Video demo (20%) | Momen wow sebelum menit 2:00; durasi 3,5–4 menit; 1080p, audio jernih |

**Bukti validasi pengguna (sangat disarankan):** uji 5 pengguna (warga Tembalang atau mahasiswa sekitar Polines) dengan 3 tugas: cek lokasi, pra-cek PBG, lapor. Catat waktu penyelesaian dan satu kutipan per orang untuk video dan README.

## Lingkup fitur

Delapan modul, enam di antaranya P0 (wajib jalan saat submit). Dengan tim 2 orang (Danar backend, Kwien frontend), P1 dikerjakan hanya bila P0 lolos hari integrasi 16 Desember; P2 hanya bila ada sisa waktu.

| Modul | Prioritas | Kata kunci yang dijawab |
| --- | --- | --- |
| M1 Peta audit publik | P0 | Transparansi |
| M2 Mesin cek kepatuhan | P0 | Transparansi |
| M3 Pra-cek PBG, syarat, dan retribusi resmi | P0 | Efisiensi, antikorupsi |
| M4 Deteksi izin janggal | P0 | Antikorupsi, akuntabilitas |
| M5 Lapor, status SLA, dan hak jawab | P0 | Akuntabilitas, efisiensi |
| M6 Log audit ber-anchor dan open data | P0 | Akuntabilitas, transparansi |
| M7 Simulator dampak hidrologi | P0 (versi dasar) | Bukti dampak (momen wow) |
| M8 Dashboard kinerja instansi | P1 | Akuntabilitas institusi |
| M9 Ringkasan bahasa awam (AI) | P2 | UX |

### M1 Peta audit publik

- Halaman utama langsung peta Semarang Atas dengan tombol "Coba kasus sampel"; tanpa login.
- Layer yang bisa dinyalakan: zona RDTR (lindung/resapan, permukiman, rawan bencana), koridor sempadan sungai (buffer dihitung dari aturan, bukan angka tetap), pin proyek berwarna status, klaster laporan warga.
- Toggle basemap jalan dan citra satelit; legenda selalu terlihat.
- **Diterima jika:** semua layer termuat < 3 detik di koneksi 4G dan klik pin membuka panel hasil.

### M2 Mesin cek kepatuhan

- Input: klik titik di peta, atau koordinat; opsional gambar poligon tapak bangunan di atas citra satelit dan isi luas lahan.
- Empat pemeriksaan: zona RDTR (point-in-polygon), jarak ke sungai vs sempadan wajib per ruas, kemiringan lereng dari grid DEM, KDB terukur vs batas zona.
- Output: status tegas (Patuh / Perlu Verifikasi / Indikasi Pelanggaran), skor risiko 0–100 dengan rincian per komponen, dan pasal rujukan per pemeriksaan.
- **Diterima jika:** kelima kasus seed menghasilkan status yang sama dengan tabel seed, dan setiap angka bisa ditelusuri ke rumusnya di panel "Cara menghitung".

### M3 Pra-cek PBG, syarat, dan retribusi resmi

- Wizard 3 langkah untuk calon pemohon: lokasi → rencana (fungsi bangunan, luas lahan, luas lantai dasar, jumlah lantai) → hasil.
- Hasil: kelayakan awal (memakai mesin M2), daftar potensi penolakan beserta cara memperbaikinya, checklist dokumen sesuai fungsi bangunan, tahapan dan estimasi waktu layanan, dan estimasi retribusi resmi dengan rumusnya.
- Pesan tetap di layar: "Biaya resmi hanya retribusi yang tercantum. Pungutan lain dapat dilaporkan." dengan tautan kanal pengaduan resmi.
- **Diterima jika:** pemohon bisa mengunduh ringkasan pra-cek (PDF atau cetak) dan ringkasan itu menyebut dasar hukum tiap syarat.

### M4 Deteksi izin janggal

- Menjalankan M2 pada setiap PBG di registri sandbox. PBG aktif yang lokasinya melanggar aturan keras diberi label **Indikasi Maladministrasi Perizinan**.
- Membandingkan KDB di dokumen PBG dengan KDB terukur dari poligon tapak; selisih di atas toleransi diberi label **Ketidaksesuaian Izin vs Lapangan**.
- Bahasa selalu "indikasi yang perlu diverifikasi instansi", tidak pernah "pelanggaran" atau "korupsi".
- Daftar izin janggal punya filter kecamatan dan bisa diekspor.
- **Diterima jika:** satu kasus seed muncul sebagai izin janggal dan penjelasannya menyebut aturan mana yang bertentangan dengan izin.

### M5 Lapor, status SLA, dan hak jawab

- Lapor 3 langkah tanpa login: titik di peta → foto dan jenis dugaan → kode lacak.
- Status: Terpantau → Sinyal Anomali (≥ 2 laporan unik dalam radius 250 m) → Verifikasi Dinas (SLA 5 hari kerja, hitung mundur) → Klarifikasi / Hak Jawab → Selesai atau Ditindaklanjuti.
- Portal hak jawab: peran Dinas dan Pengembang mengunggah PBG sah, kajian drainase, atau surat teguran; setiap unggahan masuk log audit.
- Pelindung: batas 3 laporan per perangkat per hari, wajah dan pelat nomor di foto diburamkan sebelum tampil publik, metadata lokasi foto dihapus dari file publik.
- **Diterima jika:** satu laporan bisa ditelusuri dari dikirim sampai selesai, termasuk hak jawab, di demo.

### M6 Log audit ber-anchor dan open data

- Setiap perubahan status dirantai hash; kepala rantai di-checkpoint, ditandatangani, dan dipublikasikan di luar database (detail di Spesifikasi mesin).
- Tombol "Verifikasi integritas" menjalankan pengecekan di browser dan menyorot entri yang tidak cocok.
- Ekspor CSV kasus, laporan, dan izin janggal dengan lisensi data terbuka.
- **Diterima jika:** demo mengubah satu entri di database dan verifikasi menunjukkan entri itu merah.

### M7 Simulator dampak hidrologi

- Slider tutupan lahan (KDB) dan luas, intensitas hujan dihitung dari kurva IDF sesuai waktu konsentrasi, debit dibandingkan dengan kapasitas saluran hilir.
- Mode kumulatif: beberapa proyek dalam satu daerah tangkapan dijumlahkan.
- Selalu diberi label "simulasi edukatif".
- **Diterima jika:** grafik menunjukkan rasio debit terhadap kapasitas dan garis batas 100%.

### M8 Dashboard kinerja instansi (P1)

- Per instansi: jumlah laporan, persentase diverifikasi tepat SLA, rata-rata waktu tanggap, jumlah hak jawab, tren mingguan.

### M9 Ringkasan bahasa awam (P2)

- LLM merangkum hasil numerik menjadi 3 kalimat. Status dan angka tetap 100% dari mesin; ringkasan diberi label "dibantu AI".

## Spesifikasi mesin

Semua status ditentukan aturan deterministik yang tertulis di kode dan ditampilkan di panel "Cara menghitung". AI tidak pernah menentukan status. Nilai yang ditandai **[cek]** wajib diverifikasi ke dokumen resmi sebelum submit.

### 1. Sempadan sungai

Garis sempadan mengikuti [Permen PUPR 28/PRT/M/2015](https://peraturan.go.id/files/bn772-2015.pdf). Setiap ruas sungai di GeoJSON punya atribut `bertanggul`, `kedalaman_m`, dan `offset_m` (jarak garis tengah ke tepi palung, atau ke tepi luar kaki tanggul).

| Kondisi ruas (kawasan perkotaan) | Sempadan minimum (GS) | Diukur dari |
| --- | --- | --- |
| Tidak bertanggul, kedalaman ≤ 3 m | 10 m | Tepi palung |
| Tidak bertanggul, kedalaman > 3–20 m | 15 m | Tepi palung |
| Tidak bertanggul, kedalaman > 20 m | 30 m | Tepi palung |
| Bertanggul | 3 m | Tepi luar kaki tanggul |

```latex
d_{eff} = d_{garis\ tengah} - offset, \qquad \text{melanggar jika } d_{eff} < GS
```

`d_garis tengah` dihitung dengan `turf.pointToLineDistance` ke ruas terdekat. Karena OSM hanya memberi garis tengah, nilai `offset_m` dan `bertanggul` diisi manual per ruas untuk tiga sungai demo (Babon, Kripik, Garang) dan ditulis di README sebagai asumsi.

### 2. Kemiringan lereng

- **Utama:** raster kemiringan dihitung sekali dari DEMNAS BIG (resolusi sekitar 8 m) dengan metode Horn, disimpan sebagai grid 10 m berformat JSON terkuantisasi di `public/data/slope/`, lalu dibaca di browser per koordinat.
- **Cadangan:** Open-Meteo Elevation (DEM sekitar 90 m), sampel 5 titik dengan jarak ≥ 100 m, hasil diberi label "indikasi kasar". Sampel berjarak 30 m tidak valid karena jatuh di sel DEM yang sama.

```latex
p = 100 \times \sqrt{\left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2}
```

Kelas lereng: 0–8, 8–15, 15–25, 25–40, > 40%. Lereng > 40% diperlakukan sebagai kriteria kawasan lindung **[cek: Keppres 32/1990 dan Perda RTRW Semarang]**.

### 3. KDB

```latex
KDB_{terukur} = \frac{\text{luas tapak (poligon)}}{\text{luas lahan}} \times 100\%
```

Luas dihitung dengan `turf.area`. Batas KDB per zona diambil dari tabel aturan RDTR **[cek: dokumen RDTR Kota Semarang]**; di demo memakai nilai contoh berlabel.

### 4. Skor risiko dan status

```latex
R = 35z + 30s + 20l + 15k \qquad (z, s, l, k \in [0,1])
```

| Komponen | Rumus |
| --- | --- |
| z (zona) | 1 jika lindung/resapan; 0,6 jika rawan bencana; 0 lainnya |
| s (sempadan) | 1 jika d_eff < GS; (1,5·GS − d_eff)/(0,5·GS) dibatasi 0–1 di pita peringatan; 0 jika d_eff ≥ 1,5·GS |
| l (lereng) | 0 jika p < 15%; (p − 15)/25 untuk 15–40%; 1 jika ≥ 40% |
| k (KDB) | min(1, max(0, KDB − batas)/batas) |

**Aturan keras:** berada di zona lindung, d_eff < GS, KDB > batas, atau lereng ≥ 40%. Status ditentukan aturan keras dan status izin; skor hanya untuk mengurutkan.

| Kondisi | Status |
| --- | --- |
| ≥ 1 aturan keras dilanggar, PBG tidak ditemukan | Indikasi Pelanggaran |
| ≥ 1 aturan keras dilanggar, PBG aktif ditemukan | Indikasi Maladministrasi Perizinan |
| Tidak ada aturan keras dilanggar, tetapi R ≥ 40, PBG tidak ditemukan, atau ada Ketidaksesuaian Izin vs Lapangan | Perlu Verifikasi |
| Tidak ada pelanggaran, R < 40, PBG aktif, tanpa ketidaksesuaian | Patuh |

**Ketidaksesuaian izin vs lapangan:** |KDB di PBG − KDB terukur| > 10 poin persen. Toleransi 10 poin dipakai karena poligon tapak digambar manual di atas citra.

### 5. Pra-cek PBG dan retribusi

- Kelayakan awal = mesin bagian 1–4 dijalankan pada rencana pemohon.
- Checklist dokumen = tabel `syarat_pbg` per fungsi bangunan (hunian, usaha, campuran) **[cek: ketentuan PBG di PP 16/2021 dan SIMBG]**.
- Retribusi = rumus Perda Pajak dan Retribusi Daerah Kota Semarang yang berlaku, turunan PP 16/2021 **[cek nomor Perda dan parameter indeks]**. Rumus dan setiap indeks ditampilkan terbuka; di demo memakai parameter contoh berlabel.

### 6. Simulator dampak hidrologi

Waktu konsentrasi (Kirpich), dengan L panjang lintasan aliran (m) dan S kemiringan (m/m):

```latex
t_c = 0{,}0195 \, L^{0{,}77} \, S^{-0{,}385} \quad \text{(menit)}
```

Intensitas hujan (Mononobe), dengan R24 hujan harian maksimum rencana (mm) dan t_c dalam jam:

```latex
I = \frac{R_{24}}{24} \left(\frac{24}{t_c}\right)^{2/3} \quad \text{(mm/jam)}
```

Koefisien limpasan komposit dari KDB, dengan C kedap 0,90 dan C lolos air 0,25 **[cek tabel koefisien SNI 2415:2016]**:

```latex
C = KDB \cdot C_{kedap} + (1 - KDB) \cdot C_{lolos}
```

Debit puncak (metode rasional, A dalam km²):

```latex
Q = 0{,}278 \, C \, I \, A \quad \text{(m}^3\text{/detik)}
```

Kapasitas saluran hilir (Manning, penampang persegi lebar b dan tinggi h, n = 0,015 untuk beton):

```latex
Q_{kap} = \frac{1}{n} \, A_s \, R^{2/3} \, S_s^{1/2}, \qquad A_s = b h, \qquad R = \frac{b h}{b + 2h}
```

Output utama: rasio ΣQ / Q_kap dengan garis 100%. Mode kumulatif menjumlahkan Q semua proyek dalam satu daerah tangkapan, untuk menunjukkan bahwa beberapa proyek yang masing-masing kecil bisa bersama-sama melampaui kapasitas. Metode rasional hanya untuk tangkapan kecil; tampilkan peringatan bila A melewati batas yang disebut SNI **[cek batas luas]**. R24 diambil dari data stasiun BMKG terdekat **[cek]**.

### 7. Log audit ber-anchor

```latex
h_i = \mathrm{SHA256}\left(h_{i-1} \,\|\, \mathrm{JCS}(payload_i) \,\|\, ts_i\right)
```

- `JCS` = kanonikalisasi JSON (RFC 8785) agar hash stabil.
- **Checkpoint:** setiap 20 entri atau 24 jam, objek `{seq, head_hash, ts}` ditandatangani Ed25519. Kunci privat di environment server; kunci publik di README dan `/pubkey`.
- **Anchor:** checkpoint di-commit otomatis ke folder `audit-anchors/` di repo GitHub publik. Riwayat git menjadi saksi di luar database.
- **Verifikasi di browser:** hitung ulang rantai sampai checkpoint terakhir, cocokkan head hash, cek tanda tangan (pustaka `@noble/ed25519`). Hasilnya hijau, atau merah pada entri pertama yang tidak cocok.
- **Batas jujur:** entri setelah checkpoint terakhir belum terlindungi anchor. Jendela risikonya = interval checkpoint, dan ini disebut di README.

## Seed data dan alur demo

Lima kasus fiktif, satu per status, ditempatkan di koridor nyata Semarang Atas tetapi dengan koordinat digeser dan nama rekaan, supaya tidak menunjuk bangunan atau pengembang sungguhan. Banner tetap di layar: "Dataset simulasi. Nama dan lokasi proyek adalah rekaan."

| Kasus fiktif | Koridor | Kondisi di sistem | Status | Tujuan demo |
| --- | --- | --- | --- | --- |
| Proyek A — Klaster hunian hulu Babon | Tembalang | Ruas tidak bertanggul, kedalaman 4 m (GS 15 m), d_eff 6 m; KDB 78% (batas contoh 40%); tanpa PBG | Indikasi Pelanggaran | Mesin cek kepatuhan dan simulator |
| Proyek B — Ruko lereng timur | Banyumanik | PBG aktif di registri, tetapi lereng 62,7% (grid DEMNAS) dan berada di zona lindung | Indikasi Maladministrasi Perizinan | Deteksi izin janggal (fitur antikorupsi) |
| Proyek C — Hunian kos 4 lantai | Tembalang | PBG mencatat KDB 50%, KDB terukur dari poligon 72% | Perlu Verifikasi + flag Ketidaksesuaian Izin vs Lapangan, dalam Klarifikasi | Hak jawab pengembang |
| Proyek D — Kawasan komersial | Banyumanik | PBG aktif, KDB 55% (batas contoh 60%), sumur resapan, lereng 6,5% (grid DEMNAS) | Patuh | Bukti sistem objektif, tidak asal merah |
| Proyek E — Normalisasi saluran dan RTH | Pedurungan | Proyek publik dengan riwayat status lengkap | Selesai | Verifikasi integritas log |

**Alur demo end-to-end (untuk video dan final)**

1. Buka web tanpa login, klik "Coba kasus sampel" → Proyek A: jarak efektif 6 m dari sungai yang wajib 15 m, KDB 78%, skor dan pasalnya.
2. Buka simulator dari panel Proyek A: geser KDB 25% → 78%, rasio debit terhadap kapasitas saluran melewati 100%; nyalakan mode kumulatif.
3. Buka daftar izin janggal → Proyek B: "PBG aktif, tetapi lokasinya di zona lindung dengan lereng 62,7%". Tekankan kalimat "indikasi yang perlu diverifikasi".
4. Ganti peran ke calon pemohon → pra-cek PBG di lokasi baru: hasil, checklist, dan retribusi resmi dengan rumusnya.
5. Lapor 3 langkah → kode lacak → ganti peran ke Dinas, verifikasi → ganti ke Pengembang, unggah hak jawab Proyek C.
6. Klik "Verifikasi integritas" → hijau; ubah satu entri di database → merah di entri itu; tunjukkan commit anchor di GitHub.
7. (P1) Tutup dengan dashboard kinerja instansi.

## Arsitektur dan data

Semua perhitungan aturan berjalan di browser agar cepat dan bisa diaudit; server hanya menyimpan laporan, menjaga rantai log, dan menandatangani checkpoint. Data statis (GeoJSON dan grid lereng) dimuat langsung oleh browser dari folder `public/data/`.

> Diagram: arsitektur SEMARuANG · 3 lapis (lihat PRD di Claude Docs atau gambar ulang dari bagian Arsitektur).

**Stack:** Next.js (App Router) + TypeScript + Tailwind dalam satu monorepo GitHub publik; react-leaflet + @turf/turf; Recharts; Supabase (Postgres + Storage); `@noble/ed25519` dan Web Crypto untuk verifikasi; deploy Vercel.

| Data | Sumber | Integrasi |
| --- | --- | --- |
| Basemap dan citra | CartoDB Positron, Esri World Imagery | Tile live, tanpa API key |
| Pencarian alamat | Photon (komoot) | API live |
| Garis sungai dan batas kecamatan | OpenStreetMap via Overpass | GeoJSON statis + atribut ruas diisi manual |
| Zona RDTR dan rawan bencana | GISTARU ATR/BPN, InaRISK BNPB (disederhanakan) | GeoJSON statis |
| Kemiringan lereng | DEMNAS BIG (utama), Open-Meteo Elevation (cadangan) | Grid statis / API live |
| Hujan rencana R24 | Data stasiun BMKG terdekat **[cek]** | Konstanta di tabel aturan |
| Registri PBG | Sandbox mengikuti skema SIMBG (tanpa API publik) | Tabel Supabase, disebut terbuka di README |

**Skema tabel inti**

| Tabel | Kolom utama |
| --- | --- |
| `projects` | id, nama_fiktif, kecamatan, geom_titik, geom_tapak, luas_lahan_m2, pbg_id, status, skor |
| `pbg_registry` | id, nomor_pbg, fungsi, kdb_izin, tanggal_terbit, status_aktif |
| `river_segments` | id, nama_sungai, bertanggul, kedalaman_m, offset_m, gs_m (terhitung) |
| `zoning_rules` | kode_zona, kategori, kdb_maks, catatan_dasar_hukum |
| `reports` | id, kode_lacak, geom, jenis, foto_url_buram, device_hash, created_at |
| `status_events` | seq, entity_type, entity_id, from_status, to_status, payload_json, ts, prev_hash, hash |
| `checkpoints` | seq, head_hash, ts, signature, anchor_commit_url |
| `right_of_reply` | id, project_id, peran, dokumen_url, ringkasan, created_at |

## Kebutuhan non-fungsional, risiko, dan batasan

**Non-fungsional**

- **Kinerja:** GeoJSON disederhanakan < 500 KB per layer; grid lereng dipecah per tile; mesin aturan selesai < 200 ms per klik.
- **Keamanan:** Row Level Security Supabase (publik hanya baca data publik); kunci privat Ed25519 dan service key hanya di environment server; validasi input di server; rate limit laporan.
- **Privasi:** tidak ada NIK atau data pribadi; wajah dan pelat nomor diburamkan; metadata EXIF dihapus dari file publik; perangkat pelapor disimpan sebagai hash.
- **Aksesibilitas:** kontras WCAG AA; status tidak hanya dibedakan warna (ikon + teks); navigasi keyboard di panel hasil.
- **Keandalan demo:** semua data inti tersedia statis; API live (Photon, Open-Meteo) punya cadangan sehingga demo tetap jalan saat API mati.

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Juri menganggap app ini aplikasi banjir, bukan tata kelola | Skor tema turun | Narasi dibuka dari celah izin; simulator diposisikan sebagai bukti dampak; tabel kata kunci subtema di README |
| Seed data dianggap menuduh pihak nyata | Masalah etika dan hukum | Nama dan koordinat rekaan, banner "dataset simulasi", bahasa "indikasi" |
| Angka aturan salah (sempadan, KDB, lereng, retribusi) | Kredibilitas jatuh saat tanya juri | Semua nilai **[cek]** diverifikasi H2; setiap aturan menampilkan dasar hukumnya |
| Data DEMNAS terlambat diproses | Modul lereng tidak jalan | Cadangan Open-Meteo dengan label "indikasi kasar" |
| Scope terlalu lebar untuk 6 hari | Fitur setengah jadi | Tim 2 orang: P0 dibekukan 17 Des 12.00; urutan potong M9, M8, mode kumulatif M7, lalu blur foto otomatis (diganti moderasi manual) |
| Pendaftaran belum diverifikasi saat deadline | Tidak bisa submit | Daftar dan bayar 12–13 Desember |

**Batasan yang dinyatakan terbuka (README dan footer)**

- Registri PBG adalah sandbox karena SIMBG tidak menyediakan API publik.
- Status di aplikasi adalah indikasi berbasis data simulasi, bukan putusan hukum; keputusan tetap di instansi berwenang.
- Simulator hidrologi bersifat edukatif dan berlaku untuk tangkapan kecil.
- Log audit terlindungi anchor sampai checkpoint terakhir; entri sesudahnya belum.


> Rencana eksekusi (peran, integrasi, WBS, jadwal) ada di `docs/WBS.md`. Storyboard video dan persiapan tanya juri ada di `docs/VIDEO-DAN-QNA.md`.

## Sumber

- [Petaka tanggul jebol picu banjir tewaskan 2 warga Tembalang — detikJateng](https://www.detik.com/jateng/berita/d-6503824/petaka-tanggul-jebol-picu-banjir-tewaskan-2-warga-tembalang-semarang)
- [Tiga tewas dalam banjir dan longsor di Semarang — Republika](https://news.republika.co.id/berita/ro2n9v377/tiga-tewas-dalam-banjir-dan-longsor-di-semarang)
- [Banjir setinggi dada di Meteseh gegara tanggul sungai jebol — detikJateng](https://www.detik.com/jateng/berita/d-7682476/banjir-setinggi-dada-di-meteseh-semarang-gegara-tanggul-sungai-jebol)
- [Hujan deras, Perumahan Dinar Indah kebanjiran lagi — detikJateng](https://www.detik.com/jateng/berita/d-8259277/hujan-deras-di-semarang-perumahan-dinar-indah-kebanjiran-lagi)
- [Relokasi warga Dinar Indah tidak lagi ke rumah susun — ANTARA Jateng](https://jateng.antaranews.com/berita/528153/relokasi-warga-dinar-indah-tidak-lagi-ke-rumah-susun)
- [Permen PUPR 28/PRT/M/2015 tentang Penetapan Garis Sempadan Sungai dan Danau — Berita Negara 2015 No. 772](https://peraturan.go.id/files/bn772-2015.pdf)
- [Permen PUPR 28/2015 — salinan Ditjen SDA](https://sda.pu.go.id/assets/uploads/files/Permen%20Nomor%2028%20Tentang%20Penetapan%20Garis%20Sempadan%20Sungai,%20dan%20Garis%20Sempadan%20Danau.pdf)
- Rulebook Web Application dan General Rulebook Techcomfest 2027 (berkas tim)
