"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Ikon } from "./ikon";
import { Logo } from "./logo";
import { DAFTAR_PERAN, labelPeran, usePeran } from "./peran";
import { PilButton } from "./ui/liquid-glass-button";

// Kepala layar kerja: pil kaca melayang (sama dengan landing), banner simulasi di atasnya.
// Navigasi antarhalaman ada di dock bawah (dock.tsx); di sini cuma logo, peran demo, dan Lapor.

export function PilihPeran({ ringkas = false }: { ringkas?: boolean }) {
  const { peran, setPeran } = usePeran();
  return (
    <label
      className={cn(
        "relative flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--kaca-garis)] text-ink transition-colors duration-fast ease-out focus-within:border-focus hover:border-line-strong",
        ringkas ? "h-9 px-2.5 text-label-s" : "h-10 px-3.5 text-label-m",
      )}
    >
      <Ikon nama="user" ukuran={ringkas ? 14 : 16} className="text-ink-3" />
      {!ringkas && <span className="text-ink-3">Peran</span>}
      <span>{labelPeran(peran)}</span>
      <Ikon nama="chevron-down" ukuran={14} className="text-ink-3" />
      <select
        aria-label="Ganti peran demo"
        value={peran}
        onChange={(e) => setPeran(e.target.value as typeof peran)}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {DAFTAR_PERAN.map((p) => (
          <option key={p.nilai} value={p.nilai}>
            {p.label}
          </option>
        ))}
      </select>
    </label>
  );
}

const kelasPil =
  "border border-[var(--kaca-garis)] bg-[var(--kaca-isi-pekat)] shadow-[inset_0_1px_0_var(--kaca-kilau),var(--kaca-bayang)] backdrop-blur-xl backdrop-saturate-150";

export function KepalaAplikasi() {
  return (
    <header className="sticky top-0 z-40 print:hidden">
      <SimBanner />
      <div className="px-3 pt-3">
        <div className={cn("mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 rounded-full pr-2 pl-5", kelasPil)}>
          <Link href="/" aria-label="SEMARuANG, ke beranda" className="shrink-0 rounded">
            <Logo ukuran={24} />
          </Link>
          <div className="flex items-center gap-1.5">
            <div className="hidden sm:block">
              <PilihPeran />
            </div>
            <div className="sm:hidden">
              <PilihPeran ringkas />
            </div>
            <PilButton asChild className="h-10 px-4 sm:px-5">
              <Link href="/lapor">
                <Ikon nama="camera" ukuran={16} />
                Lapor
              </Link>
            </PilButton>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */

/** Banner "Dataset simulasi" — wajib selalu tampil */
export function SimBanner() {
  return (
    <div role="note" className="border-b border-[var(--kaca-garis)] bg-inset/70 font-mono text-data-s text-ink-2 backdrop-blur-xl">
      <p className="hidden items-center justify-center gap-2 px-4 py-2 xl:flex">
        <Ikon nama="info" ukuran={14} />
        DATASET SIMULASI — nama dan lokasi proyek adalah rekaan. Status adalah indikasi, bukan putusan hukum.
      </p>
      <p className="flex items-center gap-1.5 px-4 py-1.5 xl:hidden">
        <Ikon nama="info" ukuran={12} />
        DATASET SIMULASI · status = indikasi
      </p>
    </div>
  );
}
