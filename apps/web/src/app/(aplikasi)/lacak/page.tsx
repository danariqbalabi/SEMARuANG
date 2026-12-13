import type { Metadata } from "next";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { CariKode } from "@/components/lacak/lacak";

export const metadata: Metadata = { title: "Lacak laporan · SEMARuANG" };

export default function Lacak() {
  return (
    <Halaman lebar="max-w-[1040px]">
      <KepalaHalaman judul="Lacak laporan" deskripsi="Masukkan kode lacak yang kamu terima saat mengirim laporan untuk melihat statusnya." />
      <CariKode />
    </Halaman>
  );
}
