"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

// Cahaya lembut yang mengikuti kursor di atas bingkai demo. Murni dekorasi.
// Di layar sentuh (tanpa kursor) cahayanya hanyut pelan sendiri (.sorot-cahaya di globals.css).
export function Sorot({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--sx", `${e.clientX - r.left}px`);
        el.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
      className={cn("group/sorot relative", className)}
    >
      {children}
      <span
        aria-hidden
        className="sorot-cahaya pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/sorot:opacity-100"
        style={{
          background: "radial-gradient(420px circle at var(--sx, 50%) var(--sy, 50%), rgb(223 243 226 / 0.09), transparent 60%)",
        }}
      />
    </div>
  );
}
