# Prompt untuk Claude Motion

Salin semua teks di bawah garis ke Claude Motion. Lampirkan juga:
- folder kit (`semaruang-kit-video.zip`)
- `NASKAH-VIDEO.md`
- video take dan rekaman layar, dengan nama file sesuai bagian "Bahan" di bawah

---

Kamu editor dan motion designer untuk video demo lomba **Techcomfest 2027 (Web Application Competition, subtema Smart Governance & Public Service)**. Produknya **SEMARuANG**, platform web transparansi izin bangunan (PBG) dan tata ruang Kota Semarang. Juri menilai video demo dari kejelasan alur, kesan pertama, dan kualitas visual. Buat video yang terasa seperti peluncuran produk teknologi kelas atas: tenang, rapi, berwibawa. Jangan sampai terasa seperti template atau slideshow.

## Bahan

**Video talking head** (presenter bicara ke kamera, full frame, landscape):
- `take1.mp4`: hook dan perkenalan
- `take2.mp4`: cek Proyek A dan simulator
- `take3.mp4`: izin janggal dan pra-cek
- `take4.mp4`: lapor, Dinas, hak jawab, integritas log
- `take5.mp4`: penutup

**Rekaman layar asli:**
- `rekam-simulator.mp4`: slider KDB digeser dari 25% ke sekitar 78%
- `rekam-integritas.mp4`: verifikasi log hijau, lalu satu entri dipalsukan dan berubah merah

**Folder kit:**
- `web/layar/*.png`: layar desktop 2880×1800
- `mobile/layar/*.png`: layar HP 1170×2532
- `web/halaman-penuh/` dan `mobile/halaman-penuh/`: halaman utuh, untuk animasi scroll
- `mockup/laptop-*`, `mockup/hp-*`, `mockup/combo-*`: perangkat berlatar transparan
- `README.md`: keterangan setiap file

**Naskah:** `NASKAH-VIDEO.md` adalah acuan utama. Setiap tanda **[LAYAR: …]** di naskah menyebut file yang ditampilkan dan animasinya, dan harus muncul tepat saat kalimat di sebelahnya diucapkan.

## Tugas

1. Potong setiap take: buang jeda kosong, kalimat yang diulang, dan "eh/emm". Kalau presenter mengulang sebuah kalimat, pakai versi terakhir.
2. Susun take 1→5 menjadi satu video berdurasi **3:45–4:00**, 1920×1080, 30 fps.
3. Sinkronkan visual dengan ucapan sesuai tanda [LAYAR] di naskah.
4. Tambahkan teks/caption kunci, transisi, musik, dan efek suara.
5. Buat subtitle bahasa Indonesia (file .srt terpisah, plus versi burn-in).

## Tata letak presenter

- **Take 1 dan 5:** presenter full frame. Di Take 1, saat kalimat "kami membuat SEMARuANG", presenter mengecil mulus menjadi bulatan di pojok kanan bawah (diameter ±220 px, border tipis teal, bayangan lembut).
- **Take 2–4:** UI mendominasi layar dan presenter tetap di bulatan pojok. Pindahkan bulatan ke pojok lain kalau menutupi bagian UI yang sedang disorot.
- **Kalimat terakhir Take 4** ("rantainya langsung putus…"): presenter boleh membesar sebentar, lalu kembali mengecil.
- Jangan pernah menutupi banner **"Dataset simulasi"** di bagian atas layar UI.

## Gaya visual

- **Latar:** gelap #0a1215, dengan grid tipis atau motif garis kontur peta samar yang bergerak pelan.
- **Teks:** #eef0ea. Font **Instrument Sans** untuk judul dan teks, **Instrument Serif** (italik) untuk aksen kata penting.
- **Warna status** (pakai konsisten, jangan diganti):

  | Status | Warna |
  | --- | --- |
  | Patuh / aman | teal #6ccbcf |
  | Perlu verifikasi | kuning #ebc064 |
  | Indikasi pelanggaran | koral #f38c73 |
  | Indikasi maladministrasi | merah muda-ungu #ee9ac9 |
  | Selesai | abu #b4c0c3 |

- **Gerak:**
  - Ease-out halus.
  - Zoom pelan (Ken Burns) ke area yang dibicarakan.
  - Parallax ringan untuk mockup perangkat.
  - Sorotan berupa kotak membulat dengan glow warna status.
  - Hindari transisi norak (star wipe, spin, glitch berlebihan).
- **Screenshot UI:**
  - Tampilkan di dalam mockup perangkat, atau sebagai kartu melayang dengan sudut membulat dan bayangan.
  - Jangan di-stretch.
  - Crop boleh, asal banner "Dataset simulasi" tetap terlihat.
- **Teks layar:** pendek, maksimal 6 kata, berisi angka atau kata kunci yang sedang diucapkan (contoh: "6 m · wajib ≥ 15 m", "Tercatat terlambat").

## Momen yang wajib kuat

1. **Hook (0:00–0:15)**
   - Layar gelap, suara hujan.
   - Teks muncul per kata mengikuti ucapan: "6 Januari 2023", "Tanggul Babon jebol", "±2,5 m" (kata terakhir berubah koral).
   - Saat "tiga kali dalam tiga tahun": angka **3×** besar dihitung naik dengan efek air naik dari bawah frame.
   - Tulis sumber "detik.com" kecil di pojok.
2. **Simulator (sekitar 1:35, harus sebelum 2:00)**
   - Pakai `rekam-simulator.mp4`.
   - Saat angka debit melewati 100%: warna berubah teal → koral, layar bergetar halus, gelombang air naik dari bawah, dan musik drop tepat di momen ini.
   - Badge "Simulasi edukatif" tetap terlihat.
3. **Izin janggal (Take 3)**
   - Dua kartu "Izin: AKTIF ✓" dan "Aturan: zona lindung ✕" saling bertabrakan.
   - Dari tabrakan itu muncul label ungu "Indikasi Maladministrasi Perizinan".
4. **Integritas log (akhir Take 4)**
   - Rantai blok hijau.
   - Satu blok (#15) retak, lalu efek domino merah ke kanan, dengan SFX retak.
   - Pakai `rekam-integritas.mp4` sebagai bukti nyata.
5. **Penutup**
   - Tiga prinsip muncul satu per satu: "Status dari aturan, bukan AI" · "Setiap angka bisa ditelusuri" · "Keputusan tetap di instansi".
   - Lalu logo SEMARuANG + **semaruang.vercel.app** + "Techcomfest 2027".

## Alur cerita yang harus terasa

Video membawa satu pertanyaan dari awal sampai akhir: *"Bangunan di pinggir sungai itu, izinnya ada? Kalau ada, kok bisa keluar?"* Bagian-bagiannya menjawab pertanyaan itu secara berurutan:

**cek proyek → dampaknya → izin yang janggal → cara membangun yang benar → laporan warga ditindaklanjuti → catatan yang tidak bisa dipalsukan.**

Untuk menandai pergantian bagian, beri penanda kecil di pojok kiri atas: **Cek · Dampak · Izin · Tindak lanjut · Bukti**.

## Audio

- **Musik bebas royalti:**
  - Take 1: hujan + pad/piano gelap, tanpa beat.
  - Take 2: beat ambient-electronic yang optimis mulai masuk, build-up lalu drop di momen simulator.
  - Take 3–4: tempo stabil, sedikit tegang di bagian integritas.
  - Take 5: resolusi, berhenti tepat saat logo muncul.
- **Level:** suara presenter selalu jelas, musik turun (ducking) sekitar −18 dB di bawah suara.
- **Efek suara:** halus. "Tik" saat angka naik, whoosh lembut saat pindah layar, retak di integritas.
- **Suara presenter:** bersihkan noise ringan, samakan volume antar-take.

## Larangan (penting, ini aturan lomba dan etika)

- Jangan menghapus atau menutupi tulisan "Dataset simulasi". Semua nama proyek dan lokasi adalah rekaan.
- Selalu gunakan kata **"indikasi"**. Jangan pernah menambahkan teks "pelanggaran pasti", "korupsi", "pelaku", atau menyebut nama orang/perusahaan nyata.
- Jangan mengubah angka di screenshot atau membuat angka baru yang tidak diucapkan presenter.
- Label "Lewat tenggat · tercatat terlambat" di layar memang disengaja (fitur akuntabilitas). Jangan dianggap error.
- Jangan memakai logo atau aset pihak lain selain logo Techcomfest di penutup.

## Keluaran

1. `semaruang-demo-final.mp4`: 1920×1080, 30 fps, H.264, durasi 3:45–4:00, subtitle burn-in.
2. `semaruang-demo-final-tanpa-sub.mp4`
3. `semaruang-demo.srt`
4. Thumbnail 1280×720: wajah presenter + teks besar "Izinnya ada?" + mockup laptop peta + logo.

Sebelum render final, kirim dulu **rough cut** beserta daftar timestamp tiap tanda [LAYAR] supaya bisa dicek.
