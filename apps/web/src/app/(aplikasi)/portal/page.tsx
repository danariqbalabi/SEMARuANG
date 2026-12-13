import type { Metadata } from "next";
import { Suspense } from "react";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { Portal } from "@/components/portal/portal";

export const metadata: Metadata = { title: "Portal instansi & pengembang · SEMARuANG" };

export default function HalamanPortal() {
  return (
    <Halaman>
      <KepalaHalaman judul="Portal verifikasi" lanjutan="dan hak jawab. Setiap aksi tercatat di log yang bisa dicek publik." />
      <Suspense>
        <Portal />
      </Suspense>
    </Halaman>
  );
}
