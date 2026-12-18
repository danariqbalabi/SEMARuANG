# Naskah Video Demo — SEMARuANG (talking head + motion)

**Format**
- Kamu cukup rekam muka sambil menjelaskan, total **5 take**.
- Semua tampilan UI, animasi, dan teks layar dikerjakan Claude Motion berdasarkan tanda **[LAYAR: …]** di naskah ini.

**Spesifikasi**
- Total ±3:50.
- 1080p, landscape 16:9.
- Bicara ±130 kata/menit, total ±490 kata.

**Benang merah**
- Satu pertanyaan dibawa dari awal sampai akhir: *"Bangunan di pinggir sungai itu, izinnya ada nggak? Kalau ada, kok bisa keluar?"*
- Tiap take menjawab satu bagian:
  - **cek**: apakah bangunan ini boleh berdiri di sini?
  - **dampak**: kalau dibiarkan, apa akibatnya?
  - **izin**: izin yang janggal, dan cara membangun dengan benar
  - **tindak lanjut**: laporan warga sampai jawaban Dinas dan pengembang
  - **bukti**: catatan yang tidak bisa diubah diam-diam

---

## Ringkasan take

| Take | Durasi | Isi | Posisi muka di video |
| --- | --- | --- | --- |
| 1 | 0:00–0:50 | Hook banjir → pertanyaan → perkenalan | Full → hilang (3×) → full → mengecil ke pojok |
| 2 | 0:50–1:55 | Cek Proyek A → simulator (momen wow) | Bulatan pojok; hilang di sorotan Proyek A & simulator |
| 3 | 1:55–2:40 | Izin janggal → pra-cek PBG | Bulatan pojok; hilang di tabrakan izin janggal |
| 4 | 2:40–3:35 | Lapor → Dinas → hak jawab → integritas log | Bulatan pojok; hilang di lapor→lacak & rantai log |
| 5 | 3:35–3:55 | Penutup + ajakan coba | Full, hilang saat tiga prinsip & logo |

Kolom "posisi muka" itu saran untuk Motion. Muka **tidak harus selalu ada**: di momen penting muka dihilangkan, layar penuh untuk motion, suaramu tetap jalan sebagai voice over (detail di `PROMPT-MOTION.md`). Kamu sendiri cukup rekam full frame, nanti di-crop/di-overlay.

---

## TAKE 1 — Hook (±50 detik, ±105 kata)

**Gaya**
- Langsung bicara di detik pertama, **tanpa salam dan tanpa "halo juri"**.
- Tatap kamera, tempo pelan, jeda di tanda "/".

> Enam Januari dua ribu dua puluh tiga. / Tanggul Sungai Babon di Tembalang jebol. Air setinggi dua setengah meter masuk ke rumah warga, / dua orang meninggal.
>
> **[LAYAR: teks per kata di latar gelap "6 Jan 2023 · Tanggul Babon jebol · ±2,5 m", sumber detik.com kecil]**
>
> Desember dua ribu dua puluh empat, Meteseh banjir lagi. Desember dua ribu dua puluh lima, Dinar Indah. / Tiga kali, dalam tiga tahun.
>
> **[LAYAR: `web/layar/02-beranda-masalah.png`, angka 3× dihitung naik, air di kartu naik tiap tanggal disebut]**
>
> Setiap kali banjir, pertanyaannya selalu sama: / bangunan-bangunan di pinggir sungai itu, izinnya ada nggak? Kalau ada, kok bisa keluar?
>
> Masalahnya, warga tidak punya cara untuk mengecek. Izin sulit diuji publik, biayanya kabur, dan laporan warga sering hilang tanpa jejak.
>
> **[LAYAR: dua kartu masalah + chip SDG 16.5, 16.6, 16.7]**
>
> Karena itu kami membuat **SEMARuANG**.
>
> **[LAYAR: logo muncul; `mockup/combo-01-beranda-hero.png`; muka mengecil ke pojok]**

---

## TAKE 2 — Cek satu proyek + dampak (±65 detik, ±145 kata)

**Gaya:** seperti mendemokan ke teman, ada sedikit energi. Bagian simulator dibuat naik (suspense).

> SEMARuANG bisa dibuka siapa saja, tanpa login. Saya ambil satu contoh: Proyek A, klaster hunian di hulu Babon. Datanya simulasi, namanya rekaan.
>
> **[LAYAR: `web/layar/13-peta.png` → zoom ke pin A → `14-peta-proyek-a.png`]**
>
> Sistem langsung mengukur. Jaraknya ke sungai enam meter, / padahal wajibnya minimal lima belas. Lahan yang ditutup bangunan hampir delapan puluh persen, / batasnya empat puluh.
>
> **[LAYAR: sorot baris "Sempadan 6 m · wajib ≥ 15 m" dan "KDB 77,8% · maks 40%", garis sempadan di peta berkedip]**
>
> Dan ini penting: setiap angka bisa dibuka, rumusnya apa dan dasar hukumnya apa. Statusnya **indikasi pelanggaran**, / bukan vonis. Keputusannya tetap di Dinas.
>
> **[LAYAR: baris "cara menghitung" terbuka, badge "Indikasi Pelanggaran", skor 67,5]**
>
> Tapi angka saja kurang terasa. Jadi kami buat simulator. Kalau lahannya cuma dua puluh lima persen tertutup, saluran di hilir masih aman. / Sekarang geser ke kondisi Proyek A... / debit airnya **melewati kapasitas saluran**.
>
> **[LAYAR: `web/layar/19-simulator.png`, rekaman layar slider 25% → ±78%, angka 71% naik lewat 100%, warna teal → koral, efek air naik. ⭐ MOMEN WOW]**
>
> Jadi banjir bukan sekadar takdir. / Ada keputusan izin di baliknya.

---

## TAKE 3 — Izin janggal + pra-cek (±45 detik, ±95 kata)

**Gaya:** nada sedikit lebih serius di awal, lalu solutif di bagian pra-cek.

> Lalu bagaimana kalau bangunannya justru **punya izin**?
>
> Proyek B ini izinnya aktif, padahal lerengnya enam puluh dua persen dan berada di zona lindung. SEMARuANG menjalankan aturan yang sama ke setiap izin, dan yang bertentangan ditandai sebagai **indikasi maladministrasi**, untuk diverifikasi instansi.
>
> **[LAYAR: `15-peta-proyek-b.png` → `20-izin-janggal.png`, animasi "Izin: AKTIF ✓" bertabrakan dengan "Aturan: zona lindung ✕" → label ungu]**
>
> Dari sisi pemohon, kami ingin izin yang benar justru jadi lebih mudah. Lewat pra-cek tiga langkah, pemohon langsung tahu kelayakan lokasinya, dokumen yang dibutuhkan, dan retribusi resminya beserta rumus. / Di luar angka itu, bisa dilaporkan.
>
> **[LAYAR: `mockup/hp-08-pra-cek-rencana.png` → `hp-09-pra-cek-hasil.png`, step 1→2→3, sorot retribusi resmi]**

---

## TAKE 4 — Tindak lanjut + bukti (±55 detik, ±125 kata)

**Gaya:** alurnya diceritakan berurutan, tiap kalimat satu langkah. Kalimat terakhir pelan dan mantap.

> Sekarang, kalau warga melihat sesuatu yang janggal. / Cukup lapor dari HP, tanpa akun: foto, titik lokasi, lalu dapat kode lacak. Statusnya bisa dipantau siapa saja.
>
> **[LAYAR: `mockup/hp-12-lapor.png` → kode lacak diketik → `web/layar/23-lacak-detail.png`, timeline status menyala]**
>
> Laporan masuk ke Dinas, dengan tenggat lima hari kerja. Kalau terlambat, keterlambatannya **tercatat publik**. Pengembang juga punya hak jawab, misalnya mengunggah izin sah atau kajian drainase. Jadi adil untuk semua pihak.
>
> **[LAYAR: switch peran Warga → Dinas → Pengembang (`30-portal-dinas-detail.png`, `31-portal-pengembang.png`), sorot "Lewat tenggat · tercatat terlambat"]**
>
> Tapi bagaimana kalau ada yang mengubah catatan diam-diam? Setiap perubahan kami rantai dengan hash, dan ditandatangani ke GitHub publik. / Coba ubah satu entri saja... / rantainya langsung putus. Siapa pun bisa mengeceknya dari browser.
>
> **[LAYAR: rekaman `25-integritas-utuh.png` (hijau) → `26-integritas-dipalsukan.png` "Rantai rusak di entri #15" (merah), efek domino]**

---

## TAKE 5 — Penutup (±20 detik, ±50 kata)

**Gaya:** full frame, senyum di akhir. Ucapkan alamat web pelan-pelan.

> Status di SEMARuANG ditentukan aturan, **bukan AI**. Setiap angka bisa ditelusuri. Dan keputusan tetap di tangan instansi.
>
> Izin yang bisa diuji, / layanan yang bisa dimintai tanggung jawab.
>
> Coba sendiri di **semaruang dot vercel dot app**.
>
> **[LAYAR: tiga prinsip muncul satu-satu → logo + semaruang.vercel.app + logo Techcomfest; teks kecil "Dataset simulasi. Nama dan lokasi proyek rekaan."]**

---

## Cara rekam

- **Setup**
  - Kamera sejajar mata, cahaya dari depan (jendela atau lampu di belakang kamera).
  - Latar polos atau rak rapi.
  - Pakai mic clip-on/earphone kalau ada.
- **Framing:** dari dada ke atas, sisakan ruang di atas kepala. Motion akan meng-crop jadi bulatan pojok.
- **Per take**
  - Rekam **2 kali**, pilih yang terbaik. Total sesi ±20 menit.
  - Kalau salah di tengah, jangan stop: diam 2 detik, ulang dari awal kalimat itu. Nanti tinggal dipotong.
- **Teleprompter:** baca dari HP/laptop di dekat lensa (misal pakai web teleprompter). Hafalkan kalimat pertama tiap take supaya pembukaannya natural.
- **Rekaman layar asli** (simulator dan integritas): rekam terpisah di 1440×900, kursor besar, gerakan pelan, supaya Motion punya footage interaksi nyata.
- **Setelah rekam:** kirim ke Motion
  - 5 file video take terbaik
  - dua rekaman layar
  - folder kit
  - file naskah ini

## Aturan untuk Motion

- Banner "Dataset simulasi" jangan di-crop.
- Selalu pakai kata "indikasi". Jangan tambahkan teks "pelanggaran pasti" atau "korupsi".
- Gaya visual:
  - latar gelap #0a1215, teks #eef0ea, aksen teal #6ccbcf
  - koral untuk indikasi pelanggaran, ungu untuk maladministrasi
  - gerakan halus (ease-out, zoom pelan)
- Momen wow (simulator) harus tampil sebelum menit 2:00.
- Musik bebas royalti:
  - hujan + pad gelap di Take 1
  - beat masuk di Take 2, drop saat debit lewat 100%
  - resolusi di Take 5
