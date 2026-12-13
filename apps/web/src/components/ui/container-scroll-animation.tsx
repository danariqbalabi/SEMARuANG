"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

// Diadaptasi dari ContainerScroll milik Aceternity UI (ui.aceternity.com, komponen gratis).
// Perubahan: tipe props ketat, bingkai ikut palet SEMARuANG, cek layar pakai matchMedia,
// dan kartu langsung datar kalau pengguna minta reduced motion.

const KUERI_HP = "(max-width: 768px)";

function useLayarHp() {
  return useSyncExternalStore(
    (lapor) => {
      const mq = window.matchMedia(KUERI_HP);
      mq.addEventListener("change", lapor);
      return () => mq.removeEventListener("change", lapor);
    },
    () => window.matchMedia(KUERI_HP).matches,
    () => false,
  );
}

export function ContainerScroll({
  titleComponent,
  children,
}: {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const hp = useLayarHp();
  const kurangiGerak = useReducedMotion();

  const rotate = useTransform(scrollYProgress, [0, 1], kurangiGerak ? [0, 0] : [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], kurangiGerak ? [1, 1] : hp ? [0.7, 0.9] : [1.05, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], kurangiGerak ? [0, 0] : [0, -100]);

  return (
    <div ref={containerRef} className="relative flex h-[60rem] items-center justify-center p-2 md:h-[80rem] md:p-20">
      <div className="relative w-full py-10 md:py-40" style={{ perspective: "1000px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
}

function Header({ translate, titleComponent }: { translate: MotionValue<number>; titleComponent: React.ReactNode }) {
  return (
    <motion.div style={{ translateY: translate }} className="mx-auto max-w-5xl text-center">
      {titleComponent}
    </motion.div>
  );
}

function Card({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003, 0 -20px 120px -40px rgb(108 203 207 / 0.35)",
      }}
      className="mx-auto -mt-12 h-[30rem] w-full max-w-5xl rounded-[30px] border border-white/[0.12] bg-[linear-gradient(160deg,#1a2b2f,#0d1719)] p-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] md:h-[40rem] md:p-4"
    >
      <div className="h-full w-full overflow-hidden rounded-2xl bg-canvas ring-1 ring-white/[0.06]">{children}</div>
    </motion.div>
  );
}
