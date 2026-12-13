import { LatarAplikasi } from "@/components/latar";
import { KepalaAplikasi, TabBarMobile } from "@/components/navigasi";

// Shell layar kerja (peta, pra-cek, simulator, izin janggal, lapor, integritas, data, portal).
// Gelap default dengan aksen aurora; bisa diganti terang lewat tombol tema.
export default function ShellAplikasi({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate min-h-dvh">
      <LatarAplikasi />
      <a
        href="#isi"
        className="sr-only z-50 rounded-full bg-inverse px-4 py-2 text-ink-inverse focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Lompat ke isi
      </a>
      <KepalaAplikasi />
      {children}
      <TabBarMobile />
    </div>
  );
}
