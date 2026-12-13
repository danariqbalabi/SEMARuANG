import { HeaderLanding } from "@/components/landing/header";
import { SimBanner } from "@/components/navigasi";

// Landing selalu gelap (latar malam + aurora), lepas dari pilihan tema di layar kerja.
export default function LayoutLanding({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="dark" className="min-h-dvh bg-[#0a1215] text-ink">
      <SimBanner />
      <HeaderLanding />
      {children}
    </div>
  );
}
