import Link from "next/link";
import { Logo } from "../logo";
import { TautanTombol } from "../tombol";

const TAUTAN = [
  { href: "/peta", label: "Peta audit" },
  { href: "/pra-cek", label: "Pra-cek PBG" },
  { href: "/lapor", label: "Lapor" },
  { href: "/integritas", label: "Integritas log" },
];

export function HeaderLanding() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--kaca-garis)] bg-[var(--kaca-isi)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-10">
        <Link href="/" aria-label="SEMARuANG, ke beranda">
          <Logo ukuran={26} />
        </Link>
        <nav aria-label="Utama" className="hidden items-center gap-8 text-label-m text-ink-2 lg:flex">
          {TAUTAN.map((t) => (
            <Link key={t.href} href={t.href} className="transition-colors duration-fast ease-out hover:text-ink">
              {t.label}
            </Link>
          ))}
        </nav>
        <TautanTombol href="/peta" ikon={null} className="h-10">
          Buka peta
        </TautanTombol>
      </div>
    </header>
  );
}
