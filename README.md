# SEMARuANG

Platform transparansi dan akuntabilitas perizinan bangunan (PBG) dan tata ruang Kota Semarang.
Techcomfest 2027, Web Application Competition, Subtema 1: Smart Governance & Public Service.

Dokumentasi: lihat folder `docs/`. README lengkap dikerjakan di task 7.2.

## Struktur
- `apps/web` frontend Next.js
- `packages/engine` mesin aturan (TypeScript murni)
- `supabase` migrasi database
- `scripts` skrip data (lereng, seed)
- `public/data` GeoJSON dan grid statis

## Verifikasi log audit

Setiap perubahan status dirantai hash (SHA-256 atas JSON kanonik RFC 8785). Kepala rantai ditandatangani Ed25519 sebagai checkpoint, lalu di-commit ke folder `audit-anchors/` repo ini sehingga riwayat git menjadi saksi di luar database.

Kunci publik penanda tangan checkpoint (Ed25519, hex):

```
ca1d8254b6e887dabf845a751192511efc9da162c8df4195c23a00f32c5e5191
```

Batas jujur: entri setelah checkpoint terakhir belum terlindungi anchor. Jendela risikonya sama dengan interval checkpoint (setiap 20 entri atau 24 jam).
