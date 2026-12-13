"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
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
      title={tema === "dark" ? "Tema terang" : "Tema gelap"}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full text-ink-2 transition-[color,background-color,scale] duration-fast ease-out hover:bg-[color-mix(in_oklab,var(--color-text-primary)_7%,transparent)] hover:text-ink active:scale-[0.95]",
        className,
      )}
    >
      <Ikon nama={tema === "dark" ? "sun" : "moon"} ukuran={18} />
    </button>
  );
}
