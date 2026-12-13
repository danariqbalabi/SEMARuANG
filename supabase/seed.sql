-- SEED DEMO SEMARuANG. Dibuat otomatis oleh scripts/build-seed.ts, jangan edit tangan.
-- Semua nama dan lokasi proyek REKAAN (dataset simulasi). Jalankan SETELAH migrasi skema awal.
-- Hanya untuk tabel KOSONG (tidak ada perintah hapus). Mengulang tanpa mengosongkan tabel akan gagal karena duplikat.
-- Untuk mengosongkan ulang di database demo, jalankan manual (hapus tanda -- di depan baris ini):
-- truncate status_events, checkpoints, right_of_reply, reports, projects, pbg_registry, river_segments, zoning_rules cascade;

insert into zoning_rules (kode_zona, nama, kategori, kdb_maks, dasar_hukum, nilai_contoh) values
  ('PL-1', 'Kawasan lindung (simulasi)', 'lindung', 0, '{"rujukan":"RDTR Kota Semarang (poligon zona disederhanakan untuk simulasi)","status_verifikasi":"cek"}'::jsonb, true),
  ('RS-1', 'Kawasan resapan air (simulasi)', 'resapan', 20, '{"rujukan":"RDTR Kota Semarang (poligon zona disederhanakan untuk simulasi)","status_verifikasi":"cek"}'::jsonb, true),
  ('RB-1', 'Rawan banjir sempadan sungai (simulasi)', 'rawan_bencana', 40, '{"rujukan":"RDTR Kota Semarang (poligon zona disederhanakan untuk simulasi)","status_verifikasi":"cek"}'::jsonb, true),
  ('K-1', 'Perdagangan dan jasa (simulasi)', 'perdagangan_jasa', 60, '{"rujukan":"RDTR Kota Semarang (poligon zona disederhanakan untuk simulasi)","status_verifikasi":"cek"}'::jsonb, true),
  ('R-1', 'Permukiman (simulasi)', 'permukiman', 75, '{"rujukan":"RDTR Kota Semarang (poligon zona disederhanakan untuk simulasi)","status_verifikasi":"cek"}'::jsonb, true);
insert into river_segments (id, nama_sungai, bertanggul, kedalaman_m, offset_m) values
  ('babon-tengah-83299422', 'Kali Babon', true, 4, 8),
  ('babon-tengah-83299482', 'Kali Babon', true, 4, 8),
  ('babon-tengah-1356166740', 'Kali Babon', true, 4, 8),
  ('garang-utama-110155996', 'Kali Garang', false, 8, 10),
  ('garang-utama-410986593', 'Kali Garang', false, 8, 10),
  ('garang-utama-1415436965', 'Kali Garang', false, 8, 10),
  ('garang-utama-336240056', 'Kali Garang', false, 8, 10),
  ('garang-utama-1356166741', 'Kali Garang', false, 8, 10),
  ('garang-utama-176914033', 'Kali Garang', false, 8, 10),
  ('garang-utama-500550175', 'Kali Garang', false, 8, 10),
  ('garang-utama-176914031', 'Kali Garang', false, 8, 10),
  ('kripik-utama-590718140', 'Kali Kripik', false, 3, 3),
  ('lain-default-410484884', 'Sungai Gribik', false, 3, 2),
  ('lain-default-1252484881', 'Sungai Gribik', false, 3, 2),
  ('lain-default-447754159', 'Sungai Gribik', false, 3, 2),
  ('lain-default-1186538555', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-1415436968', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-1415436969', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-1415436970', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-574246436', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-576239972', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-574381436', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-574324295', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-586561211', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-463916666', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-573516279', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-573516290', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-583146744', 'Kali Seketak', false, 3, 2),
  ('lain-default-586561210', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-558950217', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-1176517877', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('babon-hulu-509111791', 'Kali Babon', false, 4, 4),
  ('lain-default-1575880436', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-475746251', 'Sungai (tanpa nama di OSM)', false, 3, 2),
  ('lain-default-23908857', 'Banjir Kanal Timur', false, 3, 2),
  ('lain-default-42746015', 'Sungai (tanpa nama di OSM)', false, 3, 2);
insert into pbg_registry (id, nomor_pbg, fungsi, kdb_izin, tanggal_terbit, status_aktif) values
  ('pbg-sim-0002', 'PBG-SIM-0002', 'usaha', 40, '2025-02-11', true),
  ('pbg-sim-0003', 'PBG-SIM-0003', 'hunian', 50, '2024-09-03', true),
  ('pbg-sim-0004', 'PBG-SIM-0004', 'usaha', 55, '2025-06-20', true),
  ('pbg-sim-0005', 'PBG-SIM-0005', 'usaha', 20, '2023-11-15', true);
insert into projects (id, nama_fiktif, kecamatan, titik, tapak, luas_lahan_m2, pbg_id, status_kepatuhan, status_kasus, flags, alasan, skor, lereng_persen, sla_deadline, instansi) values
  ('proyek-a', 'Proyek A — Klaster hunian hulu Babon', 'Tembalang', '[110.468208,-7.06654]'::jsonb, '{"type":"Polygon","coordinates":[[[110.468248,-7.066369],[110.468168,-7.066711],[110.468344,-7.066751],[110.468424,-7.066409],[110.468248,-7.066369]]]}'::jsonb, 1000, null, 'indikasi_pelanggaran', 'verifikasi_dinas', '{}'::text[], '{}'::text[], 67.5, 17.9, '2026-12-17T02:00:00.000Z', 'Dinas Penataan Ruang'),
  ('proyek-b', 'Proyek B — Ruko lereng timur', 'Banyumanik', '[110.40878,-7.05068]'::jsonb, null, 400, 'pbg-sim-0002', 'indikasi_maladministrasi', 'terpantau', array['maladministrasi']::text[], array['PBG aktif, tetapi lokasi berada di zona lindung (PL-1). Indikasi yang perlu diverifikasi instansi.','PBG aktif, tetapi kemiringan lereng 62.7% (≥ 40%). Indikasi yang perlu diverifikasi instansi.']::text[], 55, 62.7, null, 'Dinas Penataan Ruang'),
  ('proyek-c', 'Proyek C — Hunian kos 4 lantai', 'Tembalang', '[110.46,-7.03]'::jsonb, '{"type":"Polygon","coordinates":[[[110.4599141331901,-7.029914778719184],[110.46008586680989,-7.029914778719184],[110.46008586680989,-7.0300852212808165],[110.4599141331901,-7.0300852212808165],[110.4599141331901,-7.029914778719184]]]}'::jsonb, 500, 'pbg-sim-0003', 'perlu_verifikasi', 'klarifikasi', array['ketidaksesuaian_izin']::text[], array['KDB di dokumen PBG 50%, KDB terukur dari poligon tapak 71.8% (selisih 21.8 poin, toleransi 10). Indikasi yang perlu diverifikasi instansi.']::text[], 0, 4.7, null, 'Dinas Penataan Ruang'),
  ('proyek-d', 'Proyek D — Kawasan komersial', 'Banyumanik', '[110.4225,-7.0622]'::jsonb, '{"type":"Polygon","coordinates":[[[110.42234989312344,-7.062051031944378],[110.42265010687656,-7.062051031944378],[110.42265010687656,-7.0623489680556215],[110.42234989312344,-7.0623489680556215],[110.42234989312344,-7.062051031944378]]]}'::jsonb, 2000, 'pbg-sim-0004', 'patuh', 'terpantau', '{}'::text[], '{}'::text[], 0, 6.5, null, 'Dinas Penataan Ruang'),
  ('proyek-e', 'Proyek E — Normalisasi saluran dan RTH', 'Pedurungan', '[110.47,-7.01]'::jsonb, '{"type":"Polygon","coordinates":[[[110.46988915118988,-7.009889979799551],[110.47011084881012,-7.009889979799551],[110.47011084881012,-7.0101100202004485],[110.46988915118988,-7.0101100202004485],[110.46988915118988,-7.009889979799551]]]}'::jsonb, 3000, 'pbg-sim-0005', 'patuh', 'selesai', '{}'::text[], '{}'::text[], 0, 2.6, null, 'Dinas Pekerjaan Umum');
insert into reports (id, kode_lacak, titik, jenis, deskripsi, foto_url, status, project_id, device_hash, sla_deadline, instansi, created_at, responded_at) values
  ('16c9f81e-e092-4268-df24-8297123ef550', 'SR-TEMB-2A7K', '[110.468208,-7.06618]'::jsonb, 'bangunan_dekat_sungai', 'Ada pembangunan klaster rumah sangat dekat tepi sungai (data simulasi)', null, 'terpantau', 'proyek-a', '999b47d748c345092d5f1ff547c4a5ecf9551beccf468a6f3b12bc0824d464a5', null, 'Dinas Penataan Ruang', '2026-12-02T03:10:00.000Z', null),
  ('37d39422-c0f1-01d8-74a1-553535a40d3e', 'SR-TEMB-3B8M', '[110.469024,-7.06654]'::jsonb, 'bangunan_dekat_sungai', 'Pondasi baru dekat sungai, belum terlihat papan izin (data simulasi)', null, 'verifikasi_dinas', 'proyek-a', 'f8ac6cbbe3b7ca58a833ce901a5e6eae7537fc1ae0f2c7c6b5ad7fb2a7187118', '2026-12-17T02:00:00.000Z', 'Dinas Penataan Ruang', '2026-12-03T08:40:00.000Z', null),
  ('bb037c8d-31cf-a472-3335-bd629c313002', 'SR-PEDU-4C9N', '[110.470384,-7.009618]'::jsonb, 'alih_fungsi_lahan', 'Saluran dekat lahan terbuka sering meluap saat hujan (data simulasi)', null, 'selesai', 'proyek-e', '4742e68ff748ff67384ff81d2e8e13b0e547152b2e38eb5ad9fafd45d705342c', '2026-11-10T02:00:00.000Z', 'Dinas Pekerjaan Umum', '2026-11-01T02:00:00.000Z', '2026-11-06T06:00:00.000Z'),
  ('9be85508-5f36-5132-f59a-f02aa264503c', 'SR-TEMB-5D2P', '[110.459728,-7.03]'::jsonb, 'lainnya', 'Bangunan kos terlihat lebih tinggi dari informasi awal (data simulasi)', null, 'klarifikasi', 'proyek-c', 'a7cf69194dc7e2451641b4b41208596d0cc4b8234c84b0d177714517ceb7f0c4', '2026-11-30T02:00:00.000Z', 'Dinas Penataan Ruang', '2026-11-20T04:00:00.000Z', '2026-11-26T07:00:00.000Z');
insert into right_of_reply (id, project_id, peran, jenis_dokumen, dokumen_url, ringkasan, created_at) values
  ('24413a92-e0db-25c0-9aa4-922dd6c1f199', 'proyek-c', 'dinas', 'surat_teguran', null, 'Dinas meminta klarifikasi: KDB di dokumen PBG 50% sedangkan hasil ukur dari poligon tapak sekitar 72%. Mohon bukti revisi izin atau gambar terbangun. (data simulasi)', '2026-11-26T07:00:00.000Z'),
  ('08dfb16b-e3fa-b4b2-82d7-31dae3015d7e', 'proyek-e', 'dinas', 'revisi', null, 'Kajian saluran dan desain RTH direvisi mengikuti hasil verifikasi lapangan. (data simulasi)', '2026-11-06T06:00:00.000Z');
insert into status_events (seq, entity_type, entity_id, from_status, to_status, payload, ts, prev_hash, hash) values
  (1, 'project', 'proyek-e', null, 'terpantau', '{"aksi":"audit_otomatis","status_kepatuhan":"patuh","skor":0}'::jsonb, '2026-10-20T01:00:00.000Z', '0000000000000000000000000000000000000000000000000000000000000000', '13d3a20afbc959361918ad23b46e55ac89a30c389cab45dc5dac4c6fd4e4f79f'),
  (2, 'report', 'bb037c8d-31cf-a472-3335-bd629c313002', null, 'terpantau', '{"aksi":"laporan_masuk","jenis":"alih_fungsi_lahan"}'::jsonb, '2026-11-01T02:00:00.000Z', '13d3a20afbc959361918ad23b46e55ac89a30c389cab45dc5dac4c6fd4e4f79f', 'c9d5240f279bf9818919502ee31679a38d62ea68f05ce5f044f519837316bd2f'),
  (3, 'project', 'proyek-e', 'terpantau', 'sinyal_anomali', '{"aksi":"sinyal_anomali","laporan":2,"radius_m":250}'::jsonb, '2026-11-01T02:01:00.000Z', 'c9d5240f279bf9818919502ee31679a38d62ea68f05ce5f044f519837316bd2f', '52b3df8111a6eb7f63f7612c67bd47b57b9d5b9bedd9188c51b90a6c24937501'),
  (4, 'report', 'bb037c8d-31cf-a472-3335-bd629c313002', 'terpantau', 'verifikasi_dinas', '{"aksi":"mulai_verifikasi","sla_deadline":"2026-11-10T02:00:00.000Z"}'::jsonb, '2026-11-03T02:00:00.000Z', '52b3df8111a6eb7f63f7612c67bd47b57b9d5b9bedd9188c51b90a6c24937501', '2b5ef92111975969b766003d24d93276282df0762e028842294fdff8390e6bc6'),
  (5, 'project', 'proyek-e', 'sinyal_anomali', 'verifikasi_dinas', '{"aksi":"mulai_verifikasi","sla_deadline":"2026-11-10T02:00:00.000Z"}'::jsonb, '2026-11-03T02:00:00.000Z', '2b5ef92111975969b766003d24d93276282df0762e028842294fdff8390e6bc6', 'ed20f17f915452a81fc9e8c9955ba6524a1f965c52ffac536ee3121fbfa6943e'),
  (6, 'report', 'bb037c8d-31cf-a472-3335-bd629c313002', 'verifikasi_dinas', 'klarifikasi', '{"aksi":"verifikasi_dinas","catatan":"Perlu revisi desain saluran. (data simulasi)"}'::jsonb, '2026-11-06T06:00:00.000Z', 'ed20f17f915452a81fc9e8c9955ba6524a1f965c52ffac536ee3121fbfa6943e', 'ccc3dd06e99329371b62fc88fb1f59f33c0d9dc58f4f53c8df439e9150ba9a3b'),
  (7, 'project', 'proyek-e', 'verifikasi_dinas', 'klarifikasi', '{"aksi":"hak_jawab","peran":"dinas","jenis_dokumen":"revisi","reply_id":"08dfb16b-e3fa-b4b2-82d7-31dae3015d7e"}'::jsonb, '2026-11-06T06:00:00.000Z', 'ccc3dd06e99329371b62fc88fb1f59f33c0d9dc58f4f53c8df439e9150ba9a3b', 'debc33701dd775a06dd9975b8cb33af4fd8f3a81294ffe44d1b03c5ea86df734'),
  (8, 'report', 'bb037c8d-31cf-a472-3335-bd629c313002', 'klarifikasi', 'selesai', '{"aksi":"verifikasi_dinas","catatan":"Sudah ditangani. (data simulasi)"}'::jsonb, '2026-11-09T03:00:00.000Z', 'debc33701dd775a06dd9975b8cb33af4fd8f3a81294ffe44d1b03c5ea86df734', '29bfeb250a0c5ca265ae36482c1fcaac98e78ee9a2804eaddbd40fb2b390fe08'),
  (9, 'project', 'proyek-e', 'klarifikasi', 'selesai', '{"aksi":"verifikasi_dinas","catatan":"Saluran sudah dinormalisasi dan RTH selesai. Kasus ditutup. (data simulasi)"}'::jsonb, '2026-11-09T03:00:00.000Z', '29bfeb250a0c5ca265ae36482c1fcaac98e78ee9a2804eaddbd40fb2b390fe08', '22b60e8f7e50b8e8a5425e20b5a055c32679be5b2899979fdda15ec79a28a413'),
  (10, 'project', 'proyek-c', null, 'terpantau', '{"aksi":"audit_otomatis","status_kepatuhan":"perlu_verifikasi","skor":0}'::jsonb, '2026-11-18T01:00:00.000Z', '22b60e8f7e50b8e8a5425e20b5a055c32679be5b2899979fdda15ec79a28a413', '202e51cc0856c2be33b36e957b32f6b9555275b834904e85f7532fb53c39ff96'),
  (11, 'report', '9be85508-5f36-5132-f59a-f02aa264503c', null, 'terpantau', '{"aksi":"laporan_masuk","jenis":"lainnya"}'::jsonb, '2026-11-20T04:00:00.000Z', '202e51cc0856c2be33b36e957b32f6b9555275b834904e85f7532fb53c39ff96', 'd669b8e4d02393fe11134f943135cdbe0032065ebe411f2c1e53603a93b268e9'),
  (12, 'report', '9be85508-5f36-5132-f59a-f02aa264503c', 'terpantau', 'verifikasi_dinas', '{"aksi":"mulai_verifikasi","sla_deadline":"2026-11-30T02:00:00.000Z"}'::jsonb, '2026-11-23T02:00:00.000Z', 'd669b8e4d02393fe11134f943135cdbe0032065ebe411f2c1e53603a93b268e9', 'a6a009ebaf05b2b04fb0f8db566659c7047d4fa370dc2dfb380a43385388364f'),
  (13, 'project', 'proyek-c', 'terpantau', 'verifikasi_dinas', '{"aksi":"mulai_verifikasi","sla_deadline":"2026-11-30T02:00:00.000Z"}'::jsonb, '2026-11-23T02:00:00.000Z', 'a6a009ebaf05b2b04fb0f8db566659c7047d4fa370dc2dfb380a43385388364f', '94af8528d903405fe6f853a575084834aac98109c382797d5cdfb5138fdadcf5'),
  (14, 'report', '9be85508-5f36-5132-f59a-f02aa264503c', 'verifikasi_dinas', 'klarifikasi', '{"aksi":"verifikasi_dinas","catatan":"Meminta klarifikasi pengembang atas selisih KDB. (data simulasi)"}'::jsonb, '2026-11-26T07:00:00.000Z', '94af8528d903405fe6f853a575084834aac98109c382797d5cdfb5138fdadcf5', '982fbc0dbf859a30296b960bca16f12bcfef7bbb4788f68aff6ed8b5e122eb74'),
  (15, 'project', 'proyek-c', 'verifikasi_dinas', 'klarifikasi', '{"aksi":"hak_jawab","peran":"dinas","jenis_dokumen":"surat_teguran","reply_id":"24413a92-e0db-25c0-9aa4-922dd6c1f199"}'::jsonb, '2026-11-26T07:00:00.000Z', '982fbc0dbf859a30296b960bca16f12bcfef7bbb4788f68aff6ed8b5e122eb74', '5f94d6e5bcc650d8e54fa97c1b1becb1222a9ee8cc4a9b16bdf8f6ccb60f7690'),
  (16, 'project', 'proyek-a', null, 'terpantau', '{"aksi":"audit_otomatis","status_kepatuhan":"indikasi_pelanggaran","skor":67.5}'::jsonb, '2026-12-01T01:00:00.000Z', '5f94d6e5bcc650d8e54fa97c1b1becb1222a9ee8cc4a9b16bdf8f6ccb60f7690', 'da48d16e66702cb77a949bab5a7ce58f51ce480341aa1eb18ca4a381ad812ed1'),
  (17, 'project', 'proyek-b', null, 'terpantau', '{"aksi":"audit_otomatis","status_kepatuhan":"indikasi_maladministrasi","skor":55}'::jsonb, '2026-12-01T01:00:00.000Z', 'da48d16e66702cb77a949bab5a7ce58f51ce480341aa1eb18ca4a381ad812ed1', 'ae1628b8cb39394e4b80d2b1a75e0a1f32e427a51e0cc1da823959a7f5f1fb4e'),
  (18, 'project', 'proyek-d', null, 'terpantau', '{"aksi":"audit_otomatis","status_kepatuhan":"patuh","skor":0}'::jsonb, '2026-12-01T01:00:00.000Z', 'ae1628b8cb39394e4b80d2b1a75e0a1f32e427a51e0cc1da823959a7f5f1fb4e', '21233898834a8ed065f2eada8c6c79600da41e7d44068bac75a0d0fdcb5e042a'),
  (19, 'report', '16c9f81e-e092-4268-df24-8297123ef550', null, 'terpantau', '{"aksi":"laporan_masuk","jenis":"bangunan_dekat_sungai"}'::jsonb, '2026-12-02T03:10:00.000Z', '21233898834a8ed065f2eada8c6c79600da41e7d44068bac75a0d0fdcb5e042a', 'c0c81ceb6569eef63893721e25a612e1c8a17cbc53b8fc7f7b2e6db7451e5607'),
  (20, 'report', '37d39422-c0f1-01d8-74a1-553535a40d3e', null, 'sinyal_anomali', '{"aksi":"laporan_masuk","jenis":"bangunan_dekat_sungai"}'::jsonb, '2026-12-03T08:40:00.000Z', 'c0c81ceb6569eef63893721e25a612e1c8a17cbc53b8fc7f7b2e6db7451e5607', 'd50669a44838e34c8996611278447d4ffcfa4693a58c3b0ba0d970b93a1452a3'),
  (21, 'project', 'proyek-a', 'terpantau', 'sinyal_anomali', '{"aksi":"sinyal_anomali","laporan":2,"radius_m":250}'::jsonb, '2026-12-03T08:41:00.000Z', 'd50669a44838e34c8996611278447d4ffcfa4693a58c3b0ba0d970b93a1452a3', 'ed2e65e0acd057a90932f67ac0ef606da0c43ce1368272afcc1d984cac5eb8b8'),
  (22, 'report', '37d39422-c0f1-01d8-74a1-553535a40d3e', 'sinyal_anomali', 'verifikasi_dinas', '{"aksi":"mulai_verifikasi","sla_deadline":"2026-12-17T02:00:00.000Z"}'::jsonb, '2026-12-10T02:00:00.000Z', 'ed2e65e0acd057a90932f67ac0ef606da0c43ce1368272afcc1d984cac5eb8b8', '69181aa53837a24a4137b8987d5a28f52bf4e037d20854f23790b9cb340db068'),
  (23, 'project', 'proyek-a', 'sinyal_anomali', 'verifikasi_dinas', '{"aksi":"mulai_verifikasi","sla_deadline":"2026-12-17T02:00:00.000Z"}'::jsonb, '2026-12-10T02:00:00.000Z', '69181aa53837a24a4137b8987d5a28f52bf4e037d20854f23790b9cb340db068', '9466213e978d5aca68c78767feb10d00e921f0751ed4d8136ff5333891a0ccf3');
