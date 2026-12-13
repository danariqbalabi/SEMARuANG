"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Ikon } from "../ikon";
import { kelasTombol } from "../tombol";

// Satu pertanyaan, satu isian besar (ritme Typeform). Enter = lanjut ke peta.
export function CariLokasi() {
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const [galat, setGalat] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const isi = q.trim();
        if (!isi) {
          setGalat(true);
          return;
        }
        router.push(`/peta?cari=${encodeURIComponent(isi)}`);
      }}
      className="flex flex-col gap-3"
      noValidate
    >
      <label htmlFor={id} className="sr-only">
        Alamat atau nama kelurahan di Semarang
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div
          className={`group flex flex-1 items-center gap-3 border-b-2 pb-2 transition-colors duration-fast ease-out focus-within:border-accent ${
            galat ? "border-[var(--color-status-pelanggaran-fg)]" : "border-ink"
          }`}
        >
          <Ikon nama="map-pin" ukuran={26} className="shrink-0 text-ink-3 group-focus-within:text-accent" />
          <input
            id={id}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              if (galat) setGalat(false);
            }}
            placeholder="Alamat atau nama kelurahan"
            autoComplete="street-address"
            aria-invalid={galat || undefined}
            aria-describedby={`${id}-bantuan`}
            className="min-w-0 flex-1 bg-transparent text-[22px] leading-8 tracking-[-0.01em] text-ink caret-accent outline-none placeholder:text-ink-3/70 sm:text-[26px] sm:leading-9 md:text-[30px]"
          />
        </div>
        <button type="submit" className={kelasTombol("primary", "h-12 justify-center px-6 text-[15px]")}>
          Cek lokasi
        </button>
      </div>
      <p id={`${id}-bantuan`} className={`text-body-s ${galat ? "text-[var(--color-status-pelanggaran-fg)]" : "text-ink-3"}`}>
        {galat ? "Isi alamat atau nama kelurahan dulu, lalu tekan Enter." : "Tekan Enter untuk membuka hasilnya di peta."}
      </p>
    </form>
  );
}
