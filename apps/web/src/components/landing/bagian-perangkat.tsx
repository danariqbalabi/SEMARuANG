"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PratinjauPeta } from "./pratinjau-peta";

// Adegan scroll: laptop terbuka menampilkan peta audit, lalu HP masuk menampilkan alur lapor.
// Three.js baru diunduh saat bagian ini mendekati layar (dynamic import, tanpa SSR).

function KartuCadangan() {
  return (
    <div className="absolute inset-x-4 top-1/2 mx-auto h-[min(70%,560px)] max-w-5xl -translate-y-1/2 overflow-hidden rounded-[22px] border border-white/10 bg-canvas shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
      <PratinjauPeta />
    </div>
  );
}

const Perangkat3D = dynamic(() => import("./perangkat-3d").then((m) => m.Perangkat3D), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <span className="size-40 animate-pulse rounded-full bg-[radial-gradient(circle,rgb(108_203_207/0.25),transparent_70%)]" />
    </div>
  ),
});

export function BagianPerangkat({ judul }: { judul: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const kurangiGerak = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end end"] });
  const dekat = useInView(ref, { margin: "600px 0px 600px 0px" });
  const terlihat = useInView(ref, { margin: "0px" });

  // keterangan muncul berurutan mengikuti adegan
  const ketLaptop = useTransform(scrollYProgress, [0.5, 0.6], [0, 1]);
  const ketHp = useTransform(scrollYProgress, [0.78, 0.88], [0, 1]);

  return (
    <section ref={ref} className="relative h-[260vh]" aria-label="Pratinjau aplikasi di laptop dan HP">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-28">
        <div className="relative z-10 px-5 text-center">{judul}</div>
        <div className="relative min-h-0 flex-1">
          {dekat && (
            <Perangkat3D kemajuan={scrollYProgress} aktif={terlihat} kurangiGerak={kurangiGerak} cadangan={<KartuCadangan />} />
          )}
          {/* keterangan: teks pendek, isi lengkapnya ada di layar perangkat */}
          <motion.p
            style={{ opacity: kurangiGerak ? 1 : ketLaptop }}
            className="absolute bottom-[14%] left-5 max-w-[150px] border-l border-white/20 pl-3 text-[13px] leading-snug text-white/60 sm:max-w-[220px] sm:pl-4 sm:text-body-s lg:bottom-[9%] lg:left-[8%]"
          >
            <span className="block text-label-m text-white">Di laptop</span>
            Peta, zona, dan koridor sempadan per proyek.
          </motion.p>
          <motion.p
            style={{ opacity: kurangiGerak ? 1 : ketHp }}
            className="absolute right-5 bottom-[14%] max-w-[150px] border-l border-white/20 pl-3 text-[13px] leading-snug text-white/60 sm:max-w-[220px] sm:pl-4 sm:text-body-s lg:right-[6%] lg:bottom-[9%]"
          >
            <span className="block text-label-m text-white">Di HP</span>
            Foto, kirim, dapat kode lacak. Tanpa akun.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
