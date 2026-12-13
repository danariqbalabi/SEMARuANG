"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Ikon, type NamaIkon } from "./ikon";
import { Logo } from "./logo";
import { DAFTAR_PERAN, labelPeran, usePeran } from "./peran";
import { TombolTema } from "./tema";
import { PilButton } from "./ui/liquid-glass-button";

// Kepala layar kerja: pil kaca melayang (sama dengan landing), banner simulasi di atasnya.
// Desktop mulai 1280 px; di bawahnya menu ringkas + tab bar bawah.

const TAUTAN: { href: string; label: string }[] = [
  { href: "/peta", label: "Peta audit" },
  { href: "/pra-cek", label: "Pra-cek PBG" },
  { href: "/simulator", label: "Simulator" },
  { href: "/izin-janggal", label: "Izin janggal" },
  { href: "/integritas", label: "Integritas" },
  { href: "/data", label: "Data" },
];

const TAUTAN_EKSTRA: { href: string; label: string }[] = [
  { href: "/lacak", label: "Lacak laporan" },
  { href: "/instansi", label: "Kinerja instansi" },
];

const TAB: { href: string; label: string; ikon: NamaIkon }[] = [
  { href: "/peta", label: "Peta", ikon: "map-pin" },
  { href: "/pra-cek", label: "Pra-cek", ikon: "calc" },
  { href: "/lapor", label: "Lapor", ikon: "camera" },
  { href: "/izin-janggal", label: "Izin janggal", ikon: "file-alert" },
  { href: "/integritas", label: "Integritas", ikon: "shield-check" },
];

function useAktif() {
  const path = usePathname();
  return (href: string) => path === href || path.startsWith(`${href}/`);
}

/** Portal muncul hanya untuk peran Dinas/Pengembang (role switcher demo) */
function usePortal() {
  const { peran } = usePeran();
  if (peran === "dinas") return { href: "/portal", label: "Portal dinas" };
  if (peran === "pengembang") return { href: "/portal", label: "Portal pengembang" };
  return null;
}

/* ------------------------------------------------------------------ */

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
  const aktif = useAktif();
  const portal = usePortal();
  const [buka, setBuka] = useState(false);
  const path = usePathname();
  const [pathLalu, setPathLalu] = useState(path);
  if (path !== pathLalu) {
    setPathLalu(path);
    setBuka(false);
  }

  const tautan = portal ? [...TAUTAN, portal] : TAUTAN;

  return (
    <header className="sticky top-0 z-40 print:hidden">
      <SimBanner />
      <div className="relative px-3 pt-3">
        <div className={cn("mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 rounded-full pr-2 pl-5", kelasPil)}>
          <Link href="/" aria-label="SEMARuANG, ke beranda" className="shrink-0 rounded">
            <Logo ukuran={24} />
          </Link>

          <nav aria-label="Utama" className="hidden items-center gap-0.5 text-label-m xl:flex">
            {tautan.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={aktif(t.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 transition-colors duration-fast ease-out",
                  aktif(t.href)
                    ? "bg-[color-mix(in_oklab,var(--color-text-primary)_9%,transparent)] text-ink"
                    : "text-ink-2 hover:bg-[color-mix(in_oklab,var(--color-text-primary)_6%,transparent)] hover:text-ink",
                )}
              >
                {t.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="hidden xl:block">
              <PilihPeran />
            </div>
            <TombolTema className="hidden xl:inline-flex" />
            <PilButton asChild className="hidden h-10 px-5 xl:inline-flex">
              <Link href="/lapor">
                <Ikon nama="camera" ukuran={16} />
                Lapor
              </Link>
            </PilButton>
            <div className="xl:hidden">
              <PilihPeran ringkas />
            </div>
            <button
              type="button"
              onClick={() => setBuka((b) => !b)}
              aria-expanded={buka}
              aria-controls="menu-mobile"
              aria-label={buka ? "Tutup menu" : "Buka menu"}
              className="flex size-10 items-center justify-center rounded-full text-ink xl:hidden"
            >
              <Ikon nama={buka ? "x" : "menu"} ukuran={20} />
            </button>
          </div>
        </div>

        {buka && (
          <div
            id="menu-mobile"
            className="kaca-pekat absolute inset-x-3 top-[calc(100%+8px)] z-40 flex animate-[muncul-pudar_160ms_ease-out] flex-col rounded-[22px] p-2 xl:hidden"
          >
            {[...tautan, ...TAUTAN_EKSTRA].map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={aktif(t.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-[14px] px-3.5 py-3 text-label-m",
                  aktif(t.href) ? "bg-accent-subtle/50 text-accent-ink" : "text-ink",
                )}
              >
                {t.label}
                <Ikon nama="chevron-right" ukuran={16} className="text-ink-3" />
              </Link>
            ))}
            <div className="mt-1 flex items-center justify-between border-t border-line px-3.5 pt-3 pb-1">
              <span className="text-label-m text-ink-2">Tema</span>
              <TombolTema />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export function TabBarMobile() {
  const aktif = useAktif();
  return (
    <nav
      aria-label="Pintasan"
      className="kaca-pekat fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-30 flex items-center justify-between rounded-[22px] px-1 py-1.5 xl:hidden print:hidden"
    >
      {TAB.map((t) => {
        const a = aktif(t.href);
        const lapor = t.href === "/lapor";
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={a ? "page" : undefined}
            className={cn(
              "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-[16px] text-label-s whitespace-nowrap transition-colors duration-fast ease-out",
              lapor ? "pb-1.5" : "py-1.5",
              a ? (lapor ? "text-ink" : "bg-accent-subtle/50 text-accent-ink") : "text-ink-3",
            )}
          >
            {lapor ? (
              <span className="flex h-8 w-11 items-center justify-center rounded-full bg-inverse text-ink-inverse shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_6px_18px_-6px_rgb(108_203_207/0.5)]">
                <Ikon nama={t.ikon} ukuran={18} />
              </span>
            ) : (
              <Ikon nama={t.ikon} ukuran={22} />
            )}
            {t.label}
          </Link>
        );
      })}
    </nav>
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
