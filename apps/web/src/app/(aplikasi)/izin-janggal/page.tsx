import type { Metadata } from "next";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { DaftarIzinJanggal } from "@/components/izin-janggal/daftar";

export const metadata: Metadata = { title: "Izin janggal · SEMARuANG" };

export default function IzinJanggal() {
  return (
    <Halaman lebar="max-w-[1040px]">
      <KepalaHalaman judul="Izinnya terbit," lanjutan="tapi lokasinya bertentangan dengan aturan." />
      <DaftarIzinJanggal />
    </Halaman>
  );
}
