"use client";

import Link from "next/link";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import { Ikon } from "../ikon";
import { Logo } from "../logo";
import { PilButton } from "../ui/liquid-glass-button";

const TAUTAN = [
  { href: "/peta", label: "Peta audit" },
  { href: "/pra-cek", label: "Pra-cek PBG" },
  { href: "/lapor", label: "Lapor" },
  { href: "/integritas", label: "Integritas log" },
];

// Di puncak halaman header melebar transparan; begitu di-scroll ia menyusut jadi pil kaca di tengah.
// Banner simulasi di atas ikut tergulung, jadi pil membawa penanda "Simulasi" sendiri.
export function HeaderLanding() {
  const { scrollY } = useScroll();
  const [menyusut, setMenyusut] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setMenyusut(y > 48));

  return (
    <header className="sticky top-0 z-40 px-3 pt-3">
      <div
        className={cn(
          "mx-auto flex h-14 items-center justify-between gap-6 rounded-full border px-3 pl-5 transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-out",
          menyusut
            ? "max-w-[920px] border-white/[0.09] bg-[#0d181b]/70 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_20px_50px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl backdrop-saturate-150"
            : "max-w-[1280px] border-transparent bg-transparent",
        )}
      >
        <Link href="/" aria-label="SEMARuANG, ke beranda" className="flex items-center gap-2 rounded sm:gap-3">
          <Logo tinggi={42} prioritas />
          <span
            className={cn(
              "rounded-full bg-[var(--color-status-verifikasi-bg)] px-2 py-0.5 text-[11px] text-[var(--color-status-verifikasi-fg)] transition-opacity duration-300",
              menyusut ? "opacity-100" : "opacity-0",
            )}
          >
            Simulasi
          </span>
        </Link>
        <nav aria-label="Utama" className="hidden items-center gap-1 text-label-m text-white/65 lg:flex">
          {TAUTAN.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="rounded-full px-3.5 py-2 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white"
            >
              {t.label}
            </Link>
          ))}
        </nav>
        {/* layar sempit: cukup ikon, sama seperti tombol Lapor di header aplikasi */}
        <PilButton asChild className="h-10 w-10 shrink-0 px-0 sm:w-auto sm:px-5">
          <Link href="/peta" aria-label="Buka peta">
            <Ikon nama="map-pin" ukuran={18} className="sm:hidden" />
            <span className="hidden sm:inline">Buka peta</span>
          </Link>
        </PilButton>
      </div>
    </header>
  );
}
