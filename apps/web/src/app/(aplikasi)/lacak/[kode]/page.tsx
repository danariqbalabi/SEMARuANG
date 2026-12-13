import type { Metadata } from "next";
import { Halaman } from "@/components/app/halaman";
import { DetailLacak } from "@/components/lacak/lacak";

export async function generateMetadata({ params }: { params: Promise<{ kode: string }> }): Promise<Metadata> {
  const { kode } = await params;
  return { title: `${decodeURIComponent(kode).toUpperCase()} · Lacak laporan · SEMARuANG` };
}

export default async function DetailLaporan({ params }: { params: Promise<{ kode: string }> }) {
  const { kode } = await params;
  return (
    <Halaman lebar="max-w-[1040px]">
      <DetailLacak kode={decodeURIComponent(kode).toUpperCase()} />
    </Halaman>
  );
}
