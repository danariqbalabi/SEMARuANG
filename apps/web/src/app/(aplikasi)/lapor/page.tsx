import type { Metadata } from "next";
import { Suspense } from "react";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { FormLapor } from "@/components/lapor/form-lapor";

export const metadata: Metadata = { title: "Lapor · SEMARuANG" };

export default function Lapor() {
  return (
    <Halaman>
      <KepalaHalaman judul="Lihat yang janggal?" lanjutan="Laporkan dalam tiga langkah, tanpa akun. Statusnya bisa dilacak siapa saja." />
      <Suspense>
        <FormLapor />
      </Suspense>
    </Halaman>
  );
}
