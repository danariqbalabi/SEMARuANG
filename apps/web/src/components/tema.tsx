"use client";

import { useSyncExternalStore } from "react";
import { Ikon } from "./ikon";

// Toggle gelap/terang. Nilai awal dipasang script di layout sebelum paint.

function baca() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function langganan(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}

export function useTema() {
  return useSyncExternalStore(langganan, baca, () => "dark" as const);
}

export function gantiTema() {
  const terang = baca() === "dark";
  if (terang) document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem("tema", terang ? "light" : "dark");
  } catch {}
}

export function TombolTema({ className = "" }: { className?: string }) {
  const tema = useTema();
  return (
    <button
      type="button"
      onClick={gantiTema}
      aria-label={tema === "dark" ? "Pakai tema terang" : "Pakai tema gelap"}
      aria-pressed={tema === "dark"}
      className={`rounded-[8px] border border-line-strong p-[9px] text-ink transition-[border-color,scale] duration-fast ease-out hover:border-ink-3 active:scale-[0.97] active:duration-instant ${className}`}
    >
      <Ikon nama="moon" ukuran={16} />
    </button>
  );
}
