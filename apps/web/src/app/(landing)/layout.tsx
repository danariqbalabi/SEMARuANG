import { HeaderLanding } from "@/components/landing/header";
import { SimBanner } from "@/components/navigasi";

// Landing selalu terang (gaya editorial), lepas dari pilihan tema di layar kerja.
export default function LayoutLanding({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="light" className="min-h-dvh bg-inset text-ink">
      <SimBanner />
      <HeaderLanding />
      {children}
    </div>
  );
}
