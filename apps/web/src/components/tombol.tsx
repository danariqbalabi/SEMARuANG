import Link from "next/link";
import type { ComponentProps } from "react";
import { Ikon, type NamaIkon } from "./ikon";

// Tombol (Figma: Button, tinggi 44 px). Tekan = scale 0.97 tanpa bounce;
// hover cuma ganti warna/garis, nggak ada angkat atau bayangan.

type Varian = "primary" | "secondary" | "ghost";

const dasar =
  "inline-flex h-11 items-center gap-2 rounded-md text-label-m whitespace-nowrap select-none " +
  "transition-[background-color,border-color,color,scale] duration-fast ease-out " +
  "active:scale-[0.97] active:duration-instant disabled:pointer-events-none disabled:opacity-50";

const gaya: Record<Varian, string> = {
  primary: "bg-accent px-[18px] text-on-accent hover:bg-accent-hover",
  secondary: "border border-line-strong px-[18px] text-ink hover:border-ink-3",
  ghost: "px-3 text-accent-ink hover:text-ink",
};

type Umum = {
  varian?: Varian;
  /** ikon di kanan label; null = tanpa ikon */
  ikon?: NamaIkon | null;
};

export function kelasTombol(varian: Varian = "primary", extra = "") {
  return `${dasar} ${gaya[varian]} ${extra}`;
}

export function Tombol({
  varian = "primary",
  ikon = "arrow-right",
  className = "",
  children,
  type = "button",
  ...rest
}: Umum & ComponentProps<"button">) {
  return (
    <button type={type} className={kelasTombol(varian, className)} {...rest}>
      {children}
      {ikon && <Ikon nama={ikon} ukuran={18} />}
    </button>
  );
}

export function TautanTombol({
  varian = "primary",
  ikon = "arrow-right",
  className = "",
  children,
  ...rest
}: Umum & ComponentProps<typeof Link>) {
  return (
    <Link className={kelasTombol(varian, className)} {...rest}>
      {children}
      {ikon && <Ikon nama={ikon} ukuran={18} />}
    </Link>
  );
}
