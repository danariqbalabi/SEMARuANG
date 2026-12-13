import type { Metadata } from "next";
import { Suspense } from "react";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { Simulator } from "@/components/simulator/simulator";

export const metadata: Metadata = { title: "Simulator banjir · SEMARuANG" };

export default function HalamanSimulator() {
  return (
    <Halaman>
      <KepalaHalaman
        judul="Simulator banjir"
        deskripsi="Kalau lahan ditutup beton, seberapa penuh saluran di hilirnya? Geser KDB dan lihat debit airnya."
      />
      <Suspense>
        <Simulator />
      </Suspense>
    </Halaman>
  );
}
