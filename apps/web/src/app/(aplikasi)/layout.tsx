import { LatarAtlas } from "@/components/latar";
import { NavBarDesktop, NavBarMobile, SimBanner, TabBarMobile } from "@/components/navigasi";

// Shell layar kerja (peta, pra-cek, izin janggal, lapor, integritas): gaya "Atlas malam"
export default function ShellAplikasi({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate min-h-dvh">
      <LatarAtlas />
      <div className="sticky top-0 z-40">
        <NavBarDesktop />
        <NavBarMobile />
        <SimBanner />
      </div>
      <div className="pb-28 xl:pb-0">{children}</div>
      <TabBarMobile />
    </div>
  );
}
