import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Diadaptasi dari "liquid glass button" + "metal button" di 21st.dev (komponen komunitas).
// Perubahan: warna ikut token SEMARuANG, cuma varian yang dipakai yang disimpan,
// asChild beneran jalan (pakai Slottable, jadi bisa membungkus <Link>),
// filter SVG dipasang sekali di layout (bukan per tombol), dan tombol logam
// cukup pakai CSS (hover/tekan) tanpa state React.

/* ---------- liquid glass ---------- */

const ukuranCair = cva("", {
  variants: {
    ukuran: {
      sm: "h-9 px-4 text-label-s",
      md: "h-11 px-6 text-label-m",
      lg: "h-12 px-7 text-label-m",
    },
  },
  defaultVariants: { ukuran: "md" },
});

/** Pasang SEKALI per halaman; dirujuk lewat backdrop-filter: url(#kaca-cair). */
export function FilterKacaCair() {
  return (
    <svg aria-hidden className="pointer-events-none absolute size-0">
      <defs>
        <filter id="kaca-cair" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          {/* derau → dihaluskan → dipakai buat membelokkan latar di belakang tombol */}
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="derau" />
          <feGaussianBlur in="derau" stdDeviation="2" result="derauHalus" />
          <feDisplacementMap in="SourceGraphic" in2="derauHalus" scale="70" xChannelSelector="R" yChannelSelector="B" result="belok" />
          <feGaussianBlur in="belok" stdDeviation="4" />
        </filter>
      </defs>
    </svg>
  );
}

export function LiquidButton({
  className,
  ukuran,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof ukuranCair> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(
        "relative isolate inline-flex cursor-pointer items-center justify-center gap-2 rounded-full whitespace-nowrap text-ink",
        "transition-[scale] duration-300 ease-out hover:scale-[1.04] active:scale-[0.98] active:duration-100",
        "disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
        ukuranCair({ ukuran }),
        className,
      )}
      {...props}
    >
      {/* bingkai kaca: kilau tepi + bayangan dalam */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full bg-white/[0.03] shadow-[0_0_8px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)]"
      />
      {/* latar yang dibelokkan (Chromium); browser lain jatuh ke blur biasa */}
      <span
        aria-hidden
        className="absolute inset-0 -z-20 overflow-hidden rounded-full backdrop-blur-md"
        style={{ backdropFilter: 'url("#kaca-cair")' }}
      />
      <Slottable>{children}</Slottable>
    </Comp>
  );
}

/* ---------- logam ---------- */

const warnaLogam = {
  hijau: {
    luar: "bg-gradient-to-b from-[#0d3524] to-[#8fc89a]",
    dalam: "bg-gradient-to-b from-[#e8f6ea] via-[#123a2a] to-[#d4eed8]",
    tombol: "bg-gradient-to-b from-[#a8dbb0] to-[#4b8a58] text-[#f6fcf4] [text-shadow:0_-1px_0_rgb(18_66_38)]",
  },
  netral: {
    luar: "bg-gradient-to-b from-[#000] to-[#a0a0a0]",
    dalam: "bg-gradient-to-b from-[#fafafa] via-[#3e3e3e] to-[#e5e5e5]",
    tombol: "bg-gradient-to-b from-[#b9b9b9] to-[#969696] text-white [text-shadow:0_-1px_0_rgb(80_80_80)]",
  },
} as const;

export function MetalButton({
  className,
  warna = "hijau",
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & { warna?: keyof typeof warnaLogam; asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  const w = warnaLogam[warna];
  return (
    <span
      className={cn(
        "group/logam relative inline-flex rounded-full p-[1.25px] shadow-[0_3px_8px_rgb(0_0_0/0.3)]",
        "transition-[translate,box-shadow] duration-[250ms] ease-[cubic-bezier(0.1,0.4,0.2,1)]",
        "hover:shadow-[0_6px_18px_rgb(0_0_0/0.35),0_0_24px_-6px_rgb(127_182_133/0.5)] has-[:active]:translate-y-[2px] has-[:active]:shadow-[0_1px_2px_rgb(0_0_0/0.3)]",
        w.luar,
      )}
    >
      <span aria-hidden className={cn("absolute inset-px rounded-full", w.dalam)} />
      <Comp
        className={cn(
          "relative z-10 m-px inline-flex h-11 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-label-m font-semibold whitespace-nowrap",
          "transition-[scale,filter] duration-[250ms] ease-[cubic-bezier(0.1,0.4,0.2,1)] group-hover/logam:brightness-105 active:scale-[0.97]",
          "disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
          w.tombol,
          className,
        )}
        {...props}
      >
        {/* kilau tipis di atas, makin terang saat hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-white/25 to-transparent opacity-60 transition-opacity duration-300 group-hover/logam:opacity-100"
        />
        <Slottable>{children}</Slottable>
      </Comp>
    </span>
  );
}
