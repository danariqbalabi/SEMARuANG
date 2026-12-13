import Link from "next/link";
import { StatusBadge, StatusPin, labelStatus, type NadaStatus } from "../status";

// Lima kasus sampel fiktif (PRD, tabel seed). Detail cuma muncul saat hover/fokus.
export const SAMPEL: { kode: string; nama: string; kecamatan: string; status: NadaStatus }[] = [
  { kode: "A", nama: "Klaster hunian hulu Babon", kecamatan: "Tembalang", status: "indikasi_pelanggaran" },
  { kode: "B", nama: "Ruko lereng timur", kecamatan: "Banyumanik", status: "indikasi_maladministrasi" },
  { kode: "C", nama: "Hunian kos 4 lantai", kecamatan: "Tembalang", status: "perlu_verifikasi" },
  { kode: "D", nama: "Kawasan komersial", kecamatan: "Banyumanik", status: "patuh" },
  { kode: "E", nama: "Normalisasi saluran dan RTH", kecamatan: "Pedurungan", status: "selesai" },
];

export function KasusSampel() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
      <span className="text-body-s text-ink-3">atau coba kasus sampel</span>
      <ul className="flex items-center gap-2">
        {SAMPEL.map((s) => (
          <li key={s.kode} className="group relative">
            <Link
              href={`/peta?proyek=${s.kode.toLowerCase()}`}
              aria-label={`Proyek ${s.kode}, ${s.nama}, ${s.kecamatan}: ${labelStatus(s.status)}`}
              className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] py-1 pr-3 pl-1 text-label-m text-ink-2 transition-colors duration-fast ease-out hover:border-white/20 hover:text-ink"
            >
              <StatusPin status={s.status} className="scale-[0.8]" />
              {s.kode}
            </Link>
            <div
              role="tooltip"
              className="kaca-pekat pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-20 flex w-64 -translate-x-1/2 translate-y-1 flex-col gap-2 rounded-[14px] p-4 text-left opacity-0 transition-[opacity,translate] duration-fast ease-out group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <span className="text-label-m text-ink">{s.nama}</span>
              <span className="text-body-s text-ink-3">{s.kecamatan}</span>
              <StatusBadge status={s.status} className="self-start" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
