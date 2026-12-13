import type { Metadata } from "next";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { Integritas } from "@/components/integritas/integritas";

export const metadata: Metadata = { title: "Integritas log · SEMARuANG" };

export default function HalamanIntegritas() {
  return (
    <Halaman>
      <KepalaHalaman judul="Riwayat status tidak bisa diubah diam-diam." lanjutan="Cek sendiri di browser." />
      <Integritas />
    </Halaman>
  );
}
