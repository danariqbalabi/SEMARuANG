# Keputusan Final — SEMARuANG

| Keputusan | Alasan |
| --- | --- |
| Subtema 1 (Smart Governance), bukan lingkungan atau kebencanaan | Panduan subtema menekankan transparansi, akuntabilitas, efisiensi pelayanan publik, dan bebas korupsi. Banjir diposisikan sebagai dampak yang membuktikan urgensi, bukan inti produk. |
| Fokus perizinan bangunan (PBG) dan tata ruang Semarang | Belum ada pesaing yang menggarap perizinan; menghindari klaster ramai (portal aduan, Dana Desa, MBG, chatbot umum). |
| Bukti dampak: banjir berulang Meteseh/Dinar Indah (Kali Babon, 2023, 2024, 2025) | Terdokumentasi di berita; Pemkot menyiapkan relokasi. |
| Status dari aturan deterministik; AI hanya meringkas (P2) | Bisa diaudit dan dijelaskan ke juri; menghindari klaim AI yang tidak bisa dipertanggungjawabkan. |
| Sempadan per ruas sesuai Permen PUPR 28/2015 | Blueprint awal memakai angka tetap 15 m, yang tidak sesuai aturan. |
| Lereng dari grid DEMNAS; Open-Meteo hanya cadangan kasar | Sampel 30 m dari DEM ~90 m tidak valid. |
| Log audit: hash chain + checkpoint Ed25519 + anchor ke GitHub | Hash chain saja bisa dihitung ulang admin. Batas jujur: entri sesudah checkpoint terakhir belum terlindungi. |
| Simulator hidrologi: Kirpich, Mononobe, rasional, Manning, mode kumulatif | Momen wow di video; lebih kuat daripada pengali linear sederhana. |
| Data seed fiktif, koordinat digeser, banner simulasi | Menghindari menuduh bangunan atau pihak nyata. |
| Web desktop-first, tetap responsif sampai 375 px | Lomba kategori web app; juri menilai di desktop. |
| Nama produk: SEMARuANG (sebelumnya RuangJaga Semarang) | Keputusan tim. Ganti sisa nama lama di README, judul video, dan berkas pendaftaran. |
| Tim 2 orang: Danar backend, Kwien frontend | Total ±65 jam per orang; ada hari integrasi 16–17 Des dan waktu khusus video. |
| Ketidaksesuaian Izin vs Lapangan menaikkan status "Patuh" menjadi "Perlu Verifikasi" (13 Des) | Label "Patuh" di samping flag ketidaksesuaian membingungkan juri dan warga. |
| Zona resapan menambah skor (z = 1) tetapi bukan aturan keras; aturan keras zona hanya kawasan lindung (13 Des) | Mengikuti PRD apa adanya. |
| Zona RDTR di demo adalah poligon SIMULASI (digambar tangan + buffer 150 m sungai), kdb_maks nilai contoh; lereng di seed bernilai tetap bersumber "simulasi" (13 Des) | GISTARU dan DEMNAS belum diproses. Semua dilabeli di UI dan README; ganti dengan data resmi bila sempat (task 2.4, 2.5). |
| Lereng seed dibaca dari grid DEMNAS, bukan nilai tetap "simulasi"; Proyek B dan zona PL-1 dipindah ke lereng curam nyata di Banyumanik barat (13 Des) | Nilai lama (B 43%) bertentangan dengan grid (9,8%) yang dibaca frontend saat titik diklik. Status A–E tetap sesuai tabel seed. Seed dan database dibangun ulang, anchor checkpoint lama (seq 23) dihapus karena rantainya berubah. |
| Foto laporan hanya JPEG dan tersembunyi sampai disetujui Dinas (13 Des) | Pemburaman otomatis bergantung frontend; moderasi manual menjamin foto mentah tidak pernah tampil publik. PNG/WebP bisa membawa GPS di metadata. |
| Event log dan perubahan status ditulis dalam satu transaksi SQL (13 Des) | Mencegah status berubah tanpa tercatat di rantai hash. |
| Endpoint tulis dibatasi per IP (13 Des) | Peran demo tanpa login bisa dipakai siapa saja; batas mencegah data demo dibanjiri sebelum penilaian. |
