import type { Metadata } from "next";
import { StatusBadge } from "@/components/status";

export const metadata: Metadata = { title: "Peta audit · SEMARuANG" };

// sementara sampai task 4.1 (peta + layer) jalan
export default function Peta() {
  return (
    <main className="mx-auto flex min-h-[70dvh] max-w-5xl items-center px-4 py-16 xl:px-8">
      <section className="kaca flex w-full max-w-md flex-col gap-4 rounded-lg p-6">
        <p className="font-mono text-overline uppercase text-ink-3">Peta audit · segera</p>
        <h1 className="font-serif text-h2">Peta Semarang Atas sedang disiapkan.</h1>
        <p className="text-body-s text-ink-2">
          Pin proyek, koridor sempadan sungai, dan zona RDTR akan tampil di sini.
        </p>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status="indikasi_pelanggaran" />
          <StatusBadge status="patuh" />
        </div>
      </section>
    </main>
  );
}
