import { SLA_HARI_KERJA } from "@semaruang/engine";
import type { Metadata } from "next";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { DasborInstansi } from "@/components/instansi/dasbor";

export const metadata: Metadata = { title: "Kinerja instansi · SEMARuANG" };

export default function Instansi() {
  return (
    <Halaman>
      <KepalaHalaman judul="Kinerja instansi" deskripsi={`Seberapa cepat instansi menanggapi laporan warga, diukur dari tenggat ${SLA_HARI_KERJA} hari kerja.`} />
      <DasborInstansi />
    </Halaman>
  );
}
