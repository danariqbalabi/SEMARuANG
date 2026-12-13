import { SLA_HARI_KERJA } from "@semaruang/engine";
import type { Metadata } from "next";
import { Halaman, KepalaHalaman } from "@/components/app/halaman";
import { DasborInstansi } from "@/components/instansi/dasbor";

export const metadata: Metadata = { title: "Kinerja instansi · SEMARuANG" };

export default function Instansi() {
  return (
    <Halaman>
      <KepalaHalaman judul="Seberapa cepat instansi menanggapi?" lanjutan={`Dihitung dari laporan warga dan tenggat SLA ${SLA_HARI_KERJA} hari kerja.`} />
      <DasborInstansi />
    </Halaman>
  );
}
