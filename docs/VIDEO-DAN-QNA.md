# Video Demo dan Persiapan Tanya Juri — SEMARuANG

**Storyboard video (4 menit)** — naskah lengkap per adegan (VO, visual, motion) ada di `docs/NASKAH-VIDEO.md`.

1. **00:00‐00:35 Celah tata kelola.** "Bagaimana sebuah bangunan bisa berdiri 6 meter dari sungai? Entah izinnya tidak ada, atau izinnya keluar padahal melanggar." Potongan berita banjir Dinar Indah sebagai bukti dampak. Sebut SDG 16.5, 16.6, 16.7.
2. **00:35‐01:30 Transparansi.** Mode tamu → Proyek A → jarak efektif, lereng, KDB, skor, pasal.
3. **01:30‐02:05 Momen wow: dampak.** Simulator: rasio debit melewati kapasitas saluran; mode kumulatif.
4. **02:05‐02:40 Antikorupsi.** Proyek B: PBG aktif di lokasi yang melanggar → indikasi maladministrasi; tampilkan transparansi biaya resmi di pra-cek PBG.
5. **02:40‐03:30 Akuntabilitas.** Lapor → verifikasi Dinas → hak jawab Pengembang → verifikasi integritas, lalu ubah satu entri dan tunjukkan merah.
6. **03:30‐04:00 Penutup.** Diagram arsitektur, prinsip "status 100% dari aturan, bukan AI", tautan web.

**Persiapan tanya juri**

| Pertanyaan yang mungkin | Jawaban inti |
| --- | --- |
| Kenapa ini Subtema 1, bukan lingkungan? | Yang diperbaiki adalah proses perizinan: transparansi izin, akuntabilitas tindak lanjut, efisiensi pra-cek, dan penanda izin janggal. Banjir adalah dampak yang membuktikan urgensinya. |
| Dari mana angka sempadan? | Permen PUPR 28/2015, dibedakan per ruas: bertanggul 3 m dari kaki tanggul; tidak bertanggul 10, 15, atau 30 m menurut kedalaman. |
| Hash chain bisa dihitung ulang admin, kan? | Bisa, makanya checkpoint ditandatangani Ed25519 dan di-commit ke GitHub publik. Mengubah riwayat sebelum checkpoint akan terdeteksi. |
| Bagaimana kalau sistem salah menandai? | Status adalah indikasi, ada portal hak jawab, dan setiap angka bisa ditelusuri ke rumusnya. |
| Kenapa tidak pakai data PBG asli? | SIMBG tidak menyediakan API publik; skema sandbox mengikuti SIMBG sehingga siap diintegrasikan bila akses dibuka. |
| Bagian mana yang dibantu AI? | Sebutkan jujur per file; setiap anggota bisa menjelaskan mesin aturan, rumus hidrologi, dan rantai hash. |
