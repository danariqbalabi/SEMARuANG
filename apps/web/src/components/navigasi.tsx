"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Ikon, type NamaIkon } from "./ikon";
import { Logo } from "./logo";
import { DAFTAR_PERAN, labelPeran, usePeran } from "./peran";
import { TombolTema } from "./tema";

// Navigasi sesuai Figma: NavBar/Desktop (64 px), NavBar/Mobile (56 px), TabBar/Mobile (72 px).
// Layout desktop dipakai mulai 1280 px; di bawahnya pakai versi mobile.

const TAUTAN: { href: string; label: string }[] = [
  { href: "/", label: "Peta audit" },
  { href: "/pra-cek", label: "Pra-cek PBG" },
  { href: "/izin-janggal", label: "Izin janggal" },
  { href: "/lapor", label: "Lapor" },
  { href: "/integritas", label: "Integritas log" },
  { href: "/data", label: "Data terbuka" },
];

const TAB: { href: string; label: string; ikon: NamaIkon }[] = [
  { href: "/", label: "Peta", ikon: "map-pin" },
  { href: "/pra-cek", label: "Pra-cek", ikon: "calc" },
  { href: "/lapor", label: "Lapor", ikon: "camera" },
  { href: "/izin-janggal", label: "Izin janggal", ikon: "file-alert" },
  { href: "/integritas", label: "Integritas", ikon: "shield-check" },
];

function useAktif() {
  const path = usePathname();
  return (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
}

/* ------------------------------------------------------------------ */

function PilihPeran({ ringkas = false }: { ringkas?: boolean }) {
  const { peran, setPeran } = usePeran();
  return (
    <label
      className={`relative flex cursor-pointer items-center border border-line-strong text-ink transition-colors duration-fast ease-out focus-within:border-focus hover:border-ink-3 ${
        ringkas ? "gap-1.5 rounded-full px-2.5 py-[7px] text-label-s" : "gap-2 rounded-[8px] px-2.5 py-[7px] text-label-m"
      }`}
    >
      <Ikon nama="user" ukuran={ringkas ? 14 : 16} />
      {!ringkas && <span className="text-ink-3">Peran:</span>}
      <span>{labelPeran(peran)}</span>
      <Ikon nama="chevron-down" ukuran={ringkas ? 14 : 16} />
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

function KotakCari({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLInputElement>(null);

  // "/" buat fokus ke pencarian (kayak petunjuk di Figma)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key !== "/" || t?.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      ref.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault() /* TODO: sambungkan ke geocoder + lacak laporan */}
      className={`flex items-center gap-2 rounded-[8px] bg-inset px-3 py-2 text-ink-3 focus-within:ring-1 focus-within:ring-focus ${className}`}
    >
      <Ikon nama="search" ukuran={16} />
      <input
        ref={ref}
        type="search"
        placeholder="Cari alamat atau kode lacak"
        aria-label="Cari alamat atau kode lacak"
        className="w-[196px] min-w-0 flex-1 bg-transparent text-body-s text-ink outline-none placeholder:text-ink-3"
      />
      <kbd className="font-mono text-data-s">/</kbd>
    </form>
  );
}

/* ------------------------------------------------------------------ */

export function NavBarDesktop() {
  const aktif = useAktif();
  return (
    <header className="hidden h-16 items-center justify-between border-b border-line bg-canvas px-8 xl:flex">
      <div className="flex items-center gap-9">
        <Link href="/" aria-label="SEMARuANG, ke peta audit">
          <Logo />
        </Link>
        <nav aria-label="Utama" className="flex items-center gap-7 text-label-m">
          {TAUTAN.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              aria-current={aktif(t.href) ? "page" : undefined}
              className={
                aktif(t.href)
                  ? "text-ink underline underline-offset-4"
                  : "text-ink-2 transition-colors duration-fast ease-out hover:text-ink"
              }
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <KotakCari />
        <PilihPeran />
        <TombolTema />
      </div>
    </header>
  );
}

export function NavBarMobile() {
  const [buka, setBuka] = useState(false);
  const path = usePathname();
  // tutup menu tiap pindah halaman
  const [pathLalu, setPathLalu] = useState(path);
  if (path !== pathLalu) {
    setPathLalu(path);
    setBuka(false);
  }

  return (
    <header className="relative xl:hidden">
      <div className="flex h-14 items-center justify-between border-b border-line bg-canvas pr-3 pl-4">
        <Link href="/" aria-label="SEMARuANG, ke peta audit">
          <Logo ukuran={24} />
        </Link>
        <div className="flex items-center gap-1.5">
          <PilihPeran ringkas />
          <button
            type="button"
            onClick={() => setBuka((b) => !b)}
            aria-expanded={buka}
            aria-controls="menu-mobile"
            aria-label={buka ? "Tutup menu" : "Buka menu"}
            className="p-2.5 text-ink"
          >
            <Ikon nama={buka ? "x" : "menu"} ukuran={20} />
          </button>
        </div>
      </div>
      {/* Menu ini belum ada di Figma: isinya yang nggak muat di tab bar (cari, data terbuka, tema) */}
      {buka && (
        <div
          id="menu-mobile"
          className="absolute inset-x-0 top-full z-40 flex flex-col gap-4 border-b border-line bg-canvas px-4 pt-3 pb-5"
        >
          <KotakCari />
          <Link href="/data" className="text-label-m text-ink">
            Data terbuka
          </Link>
          <div className="flex items-center justify-between">
            <span className="text-label-m text-ink-2">Tema</span>
            <TombolTema />
          </div>
        </div>
      )}
    </header>
  );
}

export function TabBarMobile() {
  const aktif = useAktif();
  return (
    <nav
      aria-label="Utama"
      className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-line bg-surface px-2 pt-1.5 pb-[max(14px,env(safe-area-inset-bottom))] xl:hidden"
    >
      {TAB.map((t) => {
        const a = aktif(t.href);
        const lapor = t.href === "/lapor";
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={a ? "page" : undefined}
            className={`flex w-[70px] flex-col items-center gap-1 text-label-s whitespace-nowrap ${lapor ? "pb-1.5" : "py-1.5"} ${
              a ? "text-accent-ink" : "text-ink-3"
            }`}
          >
            {lapor ? (
              <span className="flex h-8 w-11 items-center justify-center rounded-full bg-accent text-on-accent">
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
    <div role="note" className="bg-inset font-mono text-data-s text-ink-2">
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
