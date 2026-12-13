import type { Metadata } from "next";
import { Suspense } from "react";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { WizardPraCek } from "@/components/pra-cek/wizard";

export const metadata: Metadata = { title: "Pra-cek PBG · SEMARuANG" };

export default function PraCek() {
  return (
    <Halaman>
      <KepalaHalaman judul="Pra-cek PBG" lanjutan="sebelum mengajukan. Tahu syarat, risiko penolakan, dan retribusi resminya." />
      <Suspense>
        <WizardPraCek />
      </Suspense>
    </Halaman>
  );
}
