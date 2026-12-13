"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Ikon } from "../ikon";
import { LogoTanda } from "../logo";
import { StatusBadge, StatusPin } from "../status";

// Potongan UI SEMARuANG yang "melayang" di sekitar judul hero, makin jauh makin pudar.
// Angka mengikuti seed (Proyek A: d_eff 6 m, GS 15 m, skor 67,5; lereng 17,9% dari grid DEMNAS).

type Gerak = { sx: MotionValue<number>; sy: MotionValue<number> };

function Panel({
  className = "",
  style,
  tunda,
  dalam,
  gerak,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  /** jeda muncul (ms) */
  tunda: number;
  /** seberapa jauh ikut kursor; makin besar makin "dekat" ke layar */
  dalam: number;
  gerak: Gerak;
  children: React.ReactNode;
}) {
  const x = useTransform(gerak.sx, (v) => v * dalam * -48);
  const y = useTransform(gerak.sy, (v) => v * dalam * -32);
  // lama melayang beda-beda biar nggak serempak
  const apung = 5200 + ((tunda * 7) % 2600);
  return (
    <motion.div
      className={`absolute rounded-[14px] border border-white/[0.07] bg-white/[0.035] shadow-[inset_0_1px_0_rgb(255_255_255/0.05),0_24px_60px_-24px_rgb(0_0_0/0.8)] backdrop-blur-md ${className}`}
      style={{
        x,
        y,
        animation: `muncul-pudar 900ms var(--ease-out) ${tunda}ms both, melayang ${apung}ms ease-in-out ${tunda}ms infinite alternate`,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

function Saklar({ nyala }: { nyala: boolean }) {
  return (
    <span className={`relative inline-flex h-4 w-7 rounded-full ${nyala ? "bg-accent/80" : "bg-white/10"}`}>
      <span className={`absolute top-0.5 size-3 rounded-full bg-white/90 ${nyala ? "left-3.5" : "left-0.5"}`} />
    </span>
  );
}

export function FragmenHero() {
  const kurangiGerak = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gerak: Gerak = {
    sx: useSpring(mx, { stiffness: 50, damping: 18 }),
    sy: useSpring(my, { stiffness: 50, damping: 18 }),
  };

  useEffect(() => {
    if (kurangiGerak) return;
    const ikut = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", ikut, { passive: true });
    return () => window.removeEventListener("pointermove", ikut);
  }, [kurangiGerak, mx, my]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden select-none lg:block">
      {/* rel alat peta, kiri atas */}
      <Panel className="top-[96px] left-[6%] flex w-12 flex-col items-center gap-3 py-3 text-ink-2 opacity-80" tunda={100} dalam={0.5} gerak={gerak}>
        <LogoTanda tinggi={26} />
        <span className="flex size-8 items-center justify-center rounded-full bg-white/10 text-ink">
          <Ikon nama="plus" ukuran={16} />
        </span>
        <Ikon nama="layers" ukuran={18} />
        <span className="flex size-8 items-center justify-center rounded-[8px] bg-[color-mix(in_oklab,var(--color-status-patuh-fg)_22%,transparent)] text-[var(--color-status-patuh-fg)]">
          <Ikon nama="waves" ukuran={18} />
        </span>
        <Ikon nama="satellite" ukuran={18} className="opacity-50" />
        <Ikon nama="map-pin" ukuran={18} className="opacity-30" />
      </Panel>

      <Panel className="top-[92px] left-[22%] flex items-center gap-2 px-3 py-2 text-label-m text-ink opacity-90" tunda={200} dalam={0.8} gerak={gerak}>
        <Ikon nama="layers" ukuran={16} />
        Zona RDTR
      </Panel>

      <Panel className="top-[418px] left-[4%] flex items-center gap-2.5 px-4 py-3 text-body-s text-ink-2 opacity-70 blur-[0.4px]" tunda={350} dalam={0.35} gerak={gerak}>
        <Ikon nama="check-circle" ukuran={18} className="text-[var(--color-status-patuh-fg)]" />
        Laporan tercatat di log
      </Panel>

      {/* tumpukan status, memudar ke bawah */}
      <Panel
        className="top-[540px] left-[8%] flex flex-col gap-3 p-4 opacity-75"
        tunda={450} dalam={0.45} gerak={gerak}
        style={{ maskImage: "linear-gradient(#000 45%, transparent)", WebkitMaskImage: "linear-gradient(#000 45%, transparent)" }}
      >
        <StatusBadge status="patuh" />
        <StatusBadge status="perlu_verifikasi" />
        <StatusBadge status="indikasi_pelanggaran" />
      </Panel>

      {/* garis ukur tapak, kayak seleksi di editor */}
      <Panel className="top-[600px] left-[28%] w-[250px] p-5 opacity-80" tunda={550} dalam={0.6} gerak={gerak}>
        <div className="relative mx-auto flex h-20 w-36 items-center justify-center rounded-[6px] border border-dashed border-[var(--color-status-pelanggaran-fg)]/70 bg-[var(--color-status-pelanggaran-fg)]/10">
          <StatusPin status="indikasi_pelanggaran" />
          {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((p) => (
            <span key={p} className={`absolute size-2 rounded-[2px] border border-ink-2 bg-canvas ${p}`} />
          ))}
        </div>
        <p className="mt-3 text-center font-mono text-data-s text-ink-3">
          <span className="text-[var(--color-status-pelanggaran-fg)]">6,0 m</span> dari tepi
        </p>
      </Panel>

      {/* panel properti ruas sungai */}
      <Panel className="top-[560px] right-[26%] w-[250px] p-4 text-body-s opacity-85" tunda={650} dalam={1} gerak={gerak}>
        <dl className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2.5">
          <dt className="text-ink-3">Ruas</dt>
          <dd className="rounded-[6px] bg-white/[0.06] px-2 py-1 text-ink">Tanpa tanggul</dd>
          <dt className="text-ink-3">Kedalaman</dt>
          <dd className="rounded-[6px] bg-white/[0.06] px-2 py-1 font-mono text-data-s text-ink">4 m</dd>
          <dt className="text-ink-3">Sempadan</dt>
          <dd className="rounded-[6px] bg-white/[0.06] px-2 py-1 font-mono text-data-s text-[var(--color-status-patuh-fg)]">15 m</dd>
        </dl>
      </Panel>

      {/* skor risiko, kanan atas */}
      <Panel className="top-[392px] right-[5%] w-[230px] p-4 opacity-75" tunda={300} dalam={0.9} gerak={gerak}>
        <p className="text-label-s text-ink-3">Skor risiko</p>
        <p className="mt-1 font-mono text-data-l text-ink">
          67,5<span className="text-data-s text-ink-3">/100</span>
        </p>
        {/* R = 35z + 30s + 20l + 15k; Proyek A: z 0,6 · s 1 · l ≈0,116 · k 0,945 */}
        <div className="mt-2 flex h-1.5 gap-0.5">
          {[
            [35, 0.6],
            [30, 1],
            [20, 0.116],
            [15, 0.945],
          ].map(([bobot, isi], j) => (
            <span key={bobot} className="overflow-hidden rounded-full bg-white/10" style={{ width: `${bobot}%` }}>
              <span
                className="block h-full origin-left bg-[var(--color-status-pelanggaran-fg)]"
                style={{ width: `${isi * 100}%`, animation: `tumbuh-x 700ms var(--ease-out) ${900 + j * 140}ms both` }}
              />
            </span>
          ))}
        </div>
      </Panel>

      {/* lapisan peta */}
      <Panel className="top-[520px] right-[4%] w-[220px] p-4 text-body-s opacity-60 blur-[0.6px]" tunda={750} dalam={0.7} gerak={gerak}>
        <p className="mb-3 text-label-s text-ink-3">Lapisan</p>
        <ul className="flex flex-col gap-2.5 text-ink-2">
          <li className="flex items-center justify-between">Zona <Saklar nyala /></li>
          <li className="flex items-center justify-between">Sempadan <Saklar nyala /></li>
          <li className="flex items-center justify-between">Satelit <Saklar nyala={false} /></li>
        </ul>
      </Panel>
    </div>
  );
}
