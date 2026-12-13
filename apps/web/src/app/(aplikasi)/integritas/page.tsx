import type { Metadata } from "next";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { Integritas } from "@/components/integritas/integritas";

export const metadata: Metadata = { title: "Integritas log · SEMARuANG" };

export default function HalamanIntegritas() {
  return (
    <Halaman>
      <KepalaHalaman judul="Integritas log" deskripsi="Setiap perubahan status tercatat berantai, jadi tidak bisa diubah diam-diam. Cek sendiri langsung di browser." />
      <Integritas />
    </Halaman>
  );
}
