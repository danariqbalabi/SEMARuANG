import type { Metadata } from "next";
import { Suspense } from "react";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { Simulator } from "@/components/simulator/simulator";

export const metadata: Metadata = { title: "Simulator dampak · SEMARuANG" };

export default function HalamanSimulator() {
  return (
    <Halaman>
      <KepalaHalaman
        judul="Kalau lahan ditutup beton,"
        lanjutan="seberapa penuh saluran di hilirnya? Geser KDB dan lihat debitnya."
      />
      <Suspense>
        <Simulator />
      </Suspense>
    </Halaman>
  );
}
