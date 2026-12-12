// Konstanta aturan. Sumber: docs/PRD.md "Spesifikasi mesin".
// Jangan ubah angka di sini tanpa konfirmasi Danar. Nilai berstatus "cek" belum diverifikasi ke dokumen resmi.
import type { DasarHukum } from "../types";

export const DASAR = {
  sempadan: {
    rujukan: "Permen PUPR 28/PRT/M/2015 tentang Penetapan Garis Sempadan Sungai dan Danau (kawasan perkotaan)",
    url: "https://peraturan.go.id/files/bn772-2015.pdf",
    status_verifikasi: "terverifikasi",
  },
  zona: {
    rujukan: "RDTR Kota Semarang (poligon zona disederhanakan untuk simulasi)",
    status_verifikasi: "cek",
  },
  lereng: {
    rujukan: "Keppres 32/1990 dan Perda RTRW Kota Semarang: lereng > 40% sebagai kriteria kawasan lindung",
    status_verifikasi: "cek",
  },
  kdb: {
    rujukan: "Ketentuan intensitas pemanfaatan ruang RDTR Kota Semarang (KDB maksimum per zona)",
    status_verifikasi: "cek",
  },
  hidrologi: {
    rujukan: "SNI 2415:2016 Tata cara perhitungan debit banjir rencana (koefisien limpasan, metode rasional)",
    status_verifikasi: "cek",
  },
  pbg: {
    rujukan: "PP 16/2021 tentang Peraturan Pelaksanaan UU 28/2002 tentang Bangunan Gedung, dan ketentuan SIMBG",
    status_verifikasi: "cek",
  },
  retribusi: {
    rujukan: "Perda Pajak Daerah dan Retribusi Daerah Kota Semarang (turunan PP 16/2021), nomor dan indeks belum dicek",
    status_verifikasi: "cek",
  },
} as const satisfies Record<string, DasarHukum>;

/** Bobot skor risiko R = 35z + 30s + 20l + 15k */
export const BOBOT = { z: 35, s: 30, l: 20, k: 15 } as const;

/** R ≥ ambang ini → Perlu Verifikasi (bila tidak ada aturan keras dilanggar) */
export const AMBANG_SKOR = 40;

/** Garis sempadan minimum kawasan perkotaan (m), Permen PUPR 28/2015 */
export const GS = {
  bertanggul: 3,
  dangkal: 10, // tidak bertanggul, kedalaman ≤ 3 m
  sedang: 15, // tidak bertanggul, kedalaman > 3–20 m
  dalam: 30, // tidak bertanggul, kedalaman > 20 m
} as const;

/** Pita peringatan sempadan: s menurun linear sampai 1,5 × GS */
export const FAKTOR_PITA_SEMPADAN = 1.5;

export const LERENG = {
  /** Di bawah ini l = 0 */
  mulai: 15,
  /** Di atas atau sama dengan ini l = 1 dan aturan keras */
  lindung: 40,
  kelas: [8, 15, 25, 40] as const,
} as const;

export const SKOR_ZONA = {
  lindung: 1,
  resapan: 1,
  rawan_bencana: 0.6,
  permukiman: 0,
  perdagangan_jasa: 0,
} as const;

/** Toleransi selisih KDB izin vs terukur (poin persen) */
export const TOLERANSI_KDB = 10;

/** Laporan unik minimum dalam radius untuk status Sinyal Anomali */
export const ANOMALI = { radius_m: 250, min_laporan: 2 } as const;

/** SLA verifikasi dinas */
export const SLA_HARI_KERJA = 5;

/** Batas laporan per perangkat per hari */
export const BATAS_LAPORAN_HARIAN = 3;

export const HIDRO = {
  c_kedap: 0.9, // [cek] SNI 2415:2016
  c_lolos: 0.25, // [cek] SNI 2415:2016
  manning_beton: 0.015,
  /**
   * [cek] Batas luas tangkapan metode rasional. 2,5 km² adalah nilai yang umum dipakai di literatur
   * hidrologi Indonesia, belum dicocokkan ke SNI. Ganti setelah task 2.5.
   */
  batas_luas_rasional_km2: 2.5,
} as const;
