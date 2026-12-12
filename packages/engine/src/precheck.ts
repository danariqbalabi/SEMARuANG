// Pra-cek PBG (M3): kelayakan awal, potensi penolakan, checklist, tahapan, estimasi retribusi.
// Semua syarat dan parameter retribusi berstatus [cek] sampai task 2.5; angka retribusi adalah contoh berlabel.
import type {
  CheckItem,
  DasarHukum,
  EngineData,
  FungsiBangunan,
  KelayakanAwal,
  ParameterRetribusi,
  PreCheckInput,
  PreCheckResult,
  SlopeResult,
} from "../types";
import { cekKepatuhan } from "./check";
import { bulat } from "./geo";
import { AMBANG_SKOR, DASAR, LERENG } from "./rules";

const PBG: DasarHukum = DASAR.pbg;

const CHECKLIST_UMUM = [
  { dokumen: "Data pemohon dan bukti kepemilikan / hak atas tanah", dasar_hukum: PBG },
  { dokumen: "Konfirmasi KKPR (Kesesuaian Kegiatan Pemanfaatan Ruang)", dasar_hukum: PBG },
  { dokumen: "Gambar situasi / rencana tapak (site plan)", dasar_hukum: PBG },
  { dokumen: "Dokumen rencana arsitektur", dasar_hukum: PBG },
  { dokumen: "Dokumen rencana struktur", dasar_hukum: PBG },
  { dokumen: "Dokumen rencana utilitas (mekanikal, elektrikal, plambing)", dasar_hukum: PBG },
];

const CHECKLIST_FUNGSI: Record<FungsiBangunan, typeof CHECKLIST_UMUM> = {
  hunian: [],
  usaha: [
    { dokumen: "Nomor Induk Berusaha (NIB)", dasar_hukum: PBG },
    { dokumen: "Dokumen lingkungan sesuai skala (SPPL / UKL-UPL / Amdal)", dasar_hukum: PBG },
  ],
  campuran: [
    { dokumen: "Nomor Induk Berusaha (NIB) untuk bagian usaha", dasar_hukum: PBG },
    { dokumen: "Dokumen lingkungan sesuai skala (SPPL / UKL-UPL / Amdal)", dasar_hukum: PBG },
  ],
};

const TAHAPAN: PreCheckResult["tahapan"] = [
  { nama: "Pendaftaran dan unggah dokumen di SIMBG", estimasi_hari_kerja: null, dasar_hukum: PBG },
  { nama: "Konsultasi perencanaan dengan TPA/TPT", estimasi_hari_kerja: null, dasar_hukum: PBG },
  { nama: "Pernyataan pemenuhan standar teknis dan penetapan retribusi", estimasi_hari_kerja: null, dasar_hukum: PBG },
  { nama: "Pembayaran retribusi", estimasi_hari_kerja: null, dasar_hukum: DASAR.retribusi },
  { nama: "Penerbitan PBG", estimasi_hari_kerja: null, dasar_hukum: PBG },
];

/**
 * Parameter retribusi CONTOH untuk demo. Struktur rumus mengikuti PP 16/2021
 * (luas lantai × indeks lokalitas × SHST × indeks terintegrasi × indeks BG terbangun);
 * semua nilai wajib diganti dengan Perda Kota Semarang yang berlaku (task 2.5).
 */
export const PARAMETER_RETRIBUSI_CONTOH = {
  shst_rp_m2: 5_000_000,
  indeks_lokalitas: 0.005,
  indeks_bg_terbangun: 1,
  indeks_fungsi: { hunian: 0.5, usaha: 0.7, campuran: 0.6 } satisfies Record<FungsiBangunan, number>,
  /** Indeks ketinggian per jumlah lantai: 1–2, 3–4, ≥ 5 */
  indeks_ketinggian: [1, 1.1, 1.2] as const,
};

export function estimasiRetribusi(input: PreCheckInput, p = PARAMETER_RETRIBUSI_CONTOH): PreCheckResult["retribusi"] {
  const llt = input.luas_lantai_dasar_m2 * input.jumlah_lantai;
  const iFungsi = p.indeks_fungsi[input.fungsi];
  const iTinggi = input.jumlah_lantai <= 2 ? p.indeks_ketinggian[0] : input.jumlah_lantai <= 4 ? p.indeks_ketinggian[1] : p.indeks_ketinggian[2];
  const it = iFungsi * iTinggi;
  const total = llt * p.indeks_lokalitas * p.shst_rp_m2 * it * p.indeks_bg_terbangun;
  const param = (nama: string, nilai: number): ParameterRetribusi => ({ nama, nilai, sumber: DASAR.retribusi, nilai_contoh: true });
  return {
    total_rp: Math.round(total),
    rumus: "Retribusi = LLt × ILo × SHST × It × Ibg, dengan It = indeks fungsi × indeks ketinggian",
    parameter: [
      param("LLt, luas total lantai (m²)", llt),
      param("ILo, indeks lokalitas", p.indeks_lokalitas),
      param("SHST, standar harga satuan tertinggi (Rp/m²)", p.shst_rp_m2),
      param(`Indeks fungsi (${input.fungsi})`, iFungsi),
      param(`Indeks ketinggian (${input.jumlah_lantai} lantai)`, iTinggi),
      param("Ibg, indeks bangunan gedung terbangun", p.indeks_bg_terbangun),
    ],
  };
}

function potensiPenolakan(items: CheckItem[], input: PreCheckInput): PreCheckResult["potensi_penolakan"] {
  const out: PreCheckResult["potensi_penolakan"] = [];
  for (const it of items) {
    if (!it.dihitung) continue;
    if (it.jenis === "zona" && it.aturan_keras) {
      out.push({
        masalah: `Lokasi berada di zona lindung (${it.nilai}).`,
        cara_perbaikan: "Pilih lokasi di luar zona lindung; konfirmasi KKPR akan menunjukkan pemanfaatan ruang yang diizinkan.",
        dasar_hukum: it.dasar_hukum,
      });
    }
    if (it.jenis === "sempadan" && typeof it.nilai === "number" && it.batas !== null) {
      if (it.aturan_keras) {
        out.push({
          masalah: `Jarak efektif ke sungai ${it.nilai} m, kurang dari sempadan ${it.batas} m.`,
          cara_perbaikan: `Geser tapak bangunan minimal ${bulat(it.batas - it.nilai)} m menjauhi sungai.`,
          dasar_hukum: it.dasar_hukum,
        });
      } else if (it.komponen > 0) {
        out.push({
          masalah: `Lokasi di pita peringatan sempadan (jarak efektif ${it.nilai} m).`,
          cara_perbaikan: "Siapkan pengukuran batas sempadan di lapangan dan pertimbangkan sumur resapan.",
          dasar_hukum: it.dasar_hukum,
        });
      }
    }
    if (it.jenis === "lereng" && typeof it.nilai === "number") {
      if (it.aturan_keras) {
        out.push({
          masalah: `Kemiringan lereng ${it.nilai}% (≥ ${LERENG.lindung}%).`,
          cara_perbaikan: "Lereng ini termasuk kriteria kawasan lindung; pilih lokasi yang lebih landai.",
          dasar_hukum: it.dasar_hukum,
        });
      } else if (it.nilai >= 25) {
        out.push({
          masalah: `Kemiringan lereng ${it.nilai}% cukup curam.`,
          cara_perbaikan: "Siapkan kajian geoteknik dan rencana penahan tanah.",
          dasar_hukum: it.dasar_hukum,
        });
      }
    }
    if (it.jenis === "kdb" && it.aturan_keras && it.batas !== null) {
      const maks = bulat((it.batas / 100) * input.luas_lahan_m2);
      out.push({
        masalah: `KDB rencana ${it.nilai}% melebihi batas zona ${it.batas}%.`,
        cara_perbaikan: `Kurangi luas lantai dasar menjadi paling besar ${maks} m² (tambah lantai bila perlu ruang).`,
        dasar_hukum: it.dasar_hukum,
      });
    }
  }
  return out;
}

export function praCekPBG(input: PreCheckInput, data: EngineData, lereng: SlopeResult | null): PreCheckResult {
  if (input.luas_lahan_m2 <= 0) throw new Error("luas lahan harus > 0");
  const kdb_rencana = (input.luas_lantai_dasar_m2 / input.luas_lahan_m2) * 100;
  const pemeriksaan = cekKepatuhan({ titik: input.titik, kdb_persen: kdb_rencana, pbg: null }, data, lereng);
  const adaKeras = pemeriksaan.pemeriksaan.some((p) => p.aturan_keras);
  const kelayakan_awal: KelayakanAwal = adaKeras ? "berisiko_ditolak" : pemeriksaan.skor.total >= AMBANG_SKOR ? "perlu_kajian" : "layak";

  const checklist: PreCheckResult["checklist"] = [...CHECKLIST_UMUM, ...CHECKLIST_FUNGSI[input.fungsi]];
  const sempadan = pemeriksaan.pemeriksaan.find((p) => p.jenis === "sempadan");
  if (sempadan?.dihitung && sempadan.komponen > 0) {
    checklist.push({
      dokumen: "Rekomendasi teknis terkait sempadan sungai",
      keterangan: "Lokasi dekat sungai; instansi pengelola sungai dapat meminta rekomendasi.",
      dasar_hukum: DASAR.sempadan,
    });
  }

  return {
    kelayakan_awal,
    pemeriksaan,
    kdb_rencana: bulat(kdb_rencana),
    potensi_penolakan: potensiPenolakan(pemeriksaan.pemeriksaan, input),
    checklist,
    tahapan: TAHAPAN,
    retribusi: estimasiRetribusi(input),
  };
}
