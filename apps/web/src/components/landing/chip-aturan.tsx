"use client";

import { useEffect, useRef, useState } from "react";
import { Ikon, type NamaIkon } from "../ikon";
import { cn } from "@/lib/utils";

const ATURAN: { nama: string; ikon: NamaIkon; isi: string; dasar: string }[] = [
  { nama: "Zona", ikon: "layers", isi: "Peruntukan lahan di titik itu.", dasar: "RDTR Kota Semarang" },
  { nama: "Sempadan", ikon: "waves", isi: "Jarak bangunan ke tepi sungai, per ruas.", dasar: "Permen PUPR 28/PRT/M/2015" },
  { nama: "Lereng", ikon: "satellite", isi: "Kemiringan tapak dari grid DEMNAS.", dasar: "Keppres 32/1990 (masih diverifikasi)" },
  { nama: "KDB", ikon: "calc", isi: "Luas tapak dibanding luas lahan.", dasar: "RDTR Kota Semarang (nilai contoh)" },
];

// Chip aturan. Dengan mouse: penjelasan muncul sebagai tooltip saat hover/fokus.
// Di layar sentuh (tanpa hover): ketuk chip, penjelasannya terbuka di bawah deretan chip.
export function ChipAturan() {
  const [pilih, setPilih] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const aktif = ATURAN.find((a) => a.nama === pilih);

  // ketuk di luar menutup penjelasan
  useEffect(() => {
    if (!pilih) return;
    const tutup = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setPilih(null);
    };
    document.addEventListener("pointerdown", tutup);
    return () => document.removeEventListener("pointerdown", tutup);
  }, [pilih]);

  return (
    <div ref={ref}>
      <ul className="flex flex-wrap gap-2" aria-label="Aturan yang dihitung">
        {ATURAN.map((a) => (
          <li key={a.nama} className="group relative">
            <button
              type="button"
              aria-describedby={`aturan-${a.nama}`}
              aria-expanded={pilih === a.nama}
              onClick={() => setPilih((p) => (p === a.nama ? null : a.nama))}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] transition-[color,border-color,background-color,scale] duration-fast hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ccbcf] active:scale-[0.96]",
                pilih === a.nama ? "border-[#6ccbcf]/60 bg-[#6ccbcf]/12 text-white" : "border-white/10 bg-white/[0.04] text-white/75",
              )}
            >
              <Ikon nama={a.ikon} ukuran={15} />
              {a.nama}
            </button>
            {/* tooltip hanya untuk perangkat ber-hover; layar sentuh pakai panel di bawah */}
            <span
              id={`aturan-${a.nama}`}
              role="tooltip"
              className="kaca-pekat pointer-events-none absolute bottom-full left-0 z-20 mb-2 hidden w-[230px] translate-y-1 rounded-xl p-3 text-left text-[13px] leading-snug opacity-0 transition-[opacity,translate] duration-fast ease-out group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:block [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100"
            >
              <span className="block text-ink">{a.isi}</span>
              <span className="mt-1 block text-ink-3">{a.dasar}</span>
            </span>
          </li>
        ))}
      </ul>
      <div
        aria-live="polite"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out [@media(hover:hover)]:hidden",
          aktif ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          {aktif && (
            <p className="kaca-pekat mt-3 max-w-[340px] rounded-xl p-3 text-[13px] leading-snug">
              <span className="block text-ink">{aktif.isi}</span>
              <span className="mt-1 block text-ink-3">{aktif.dasar}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
