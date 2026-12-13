"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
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

const PEGAS = { type: "spring", stiffness: 420, damping: 30, mass: 0.6 } as const;

// Header kaca. Latar kontur hero menembus di belakangnya (hero ditarik ke bawah header).
// Di puncak halaman pilnya melebar dan bening; begitu di-scroll menyusut ke tengah dan lebih pekat.
// Banner simulasi di atas ikut tergulung, jadi pil membawa penanda "Simulasi" sendiri.
// Menu: tautan yang disorot "ngepop" (membesar) dan kapsul kaca meluncur mengikutinya.
export function HeaderLanding() {
  const { scrollY } = useScroll();
  const [menyusut, setMenyusut] = useState(false);
  const [sorot, setSorot] = useState<string | null>(null);
  const diam = useReducedMotion();
  useMotionValueEvent(scrollY, "change", (y) => setMenyusut(y > 48));

  return (
    <header className="sticky top-0 z-40 px-3 pt-3">
      <div
        className={cn(
          "mx-auto flex h-14 items-center justify-between gap-6 rounded-full border px-3 pl-5 backdrop-blur-xl backdrop-saturate-150 transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-out",
          "shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_20px_50px_-24px_rgb(0_0_0/0.8)]",
          menyusut ? "max-w-[920px] border-white/[0.1] bg-[#0d181b]/65" : "max-w-[1280px] border-white/[0.07] bg-[#0d181b]/25",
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
        <nav aria-label="Utama" className="hidden lg:block" onPointerLeave={() => setSorot(null)}>
          <ul className="flex items-center gap-1 text-label-m">
            {TAUTAN.map((t) => {
              const aktif = sorot === t.href;
              return (
                <li key={t.href} className="relative">
                  {aktif && (
                    <motion.span
                      layoutId="sorot-menu"
                      aria-hidden
                      transition={diam ? { duration: 0 } : PEGAS}
                      className="absolute inset-0 rounded-full border border-white/[0.12] bg-white/[0.08] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_8px_24px_-10px_rgb(108_203_207/0.45)]"
                    />
                  )}
                  <Link
                    href={t.href}
                    onPointerEnter={() => setSorot(t.href)}
                    onFocus={() => setSorot(t.href)}
                    onBlur={() => setSorot(null)}
                    className="relative block rounded-full px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[#6ccbcf]"
                  >
                    <motion.span
                      className={cn("block transition-colors duration-200", aktif ? "text-white" : "text-white/65")}
                      animate={{ scale: aktif && !diam ? 1.08 : 1, y: aktif && !diam ? -1 : 0 }}
                      whileTap={diam ? undefined : { scale: 0.96 }}
                      transition={PEGAS}
                    >
                      {t.label}
                    </motion.span>
                  </Link>
                </li>
              );
            })}
          </ul>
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
