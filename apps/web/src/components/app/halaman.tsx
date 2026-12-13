import Link from "next/link";
import { cn } from "@/lib/utils";
import { Ikon } from "../ikon";

// Kerangka halaman layar kerja (selain peta yang layar penuh): judul dua nada ala landing,
// isi, lalu kaki berisi batasan yang wajib tertulis.

export function Halaman({
  children,
  className,
  lebar = "max-w-[1200px]",
}: {
  children: React.ReactNode;
  className?: string;
  lebar?: string;
}) {
  return (
    <>
      <main id="isi" className={cn("mx-auto w-full px-4 pt-10 pb-16 sm:px-6 lg:pt-14", lebar, className)}>
        {children}
      </main>
      <KakiAplikasi />
    </>
  );
}

export function KepalaHalaman({
  judul,
  lanjutan,
  aksi,
  children,
}: {
  judul: string;
  /** kalimat penjelas yang menyambung redup */
  lanjutan?: string;
  aksi?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-[720px]">
        <h1
          aria-label={lanjutan ? `${judul} ${lanjutan}` : judul}
          className="text-[34px] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-ink md:text-[46px]"
        >
          <KataBerurut teks={judul} />
          {lanjutan && (
            <>
              {" "}
              <KataBerurut teks={lanjutan} mulai={judul.split(" ").length} className="text-ink-3" />
            </>
          )}
        </h1>
        {children && <div className="animate-[naik_600ms_300ms_var(--ease-out)_both]">{children}</div>}
      </div>
      {aksi && <div className="flex shrink-0 animate-[naik_600ms_250ms_var(--ease-out)_both] flex-wrap items-center gap-2">{aksi}</div>}
    </div>
  );
}

/** Judul dipecah per kata; tiap kata muncul berurutan (CSS .kata-judul) */
function KataBerurut({ teks, mulai = 0, className }: { teks: string; mulai?: number; className?: string }) {
  const kata = teks.split(" ");
  return (
    <span aria-hidden className={className}>
      {kata.map((k, i) => (
        <span key={i}>
          <span className="kata-judul" style={{ "--i": mulai + i } as React.CSSProperties}>
            {k}
          </span>
          {i < kata.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

const BATASAN = [
  "Registri PBG adalah sandbox; SIMBG belum punya API publik.",
  "Status adalah indikasi yang perlu diverifikasi instansi, bukan putusan hukum.",
  "Simulator hidrologi bersifat edukatif, untuk tangkapan kecil.",
  "Log terlindungi anchor sampai checkpoint terakhir.",
];

export function KakiAplikasi() {
  return (
    <footer className="border-t border-line print:hidden">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 pt-8 pb-32 sm:px-6">
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {BATASAN.map((b) => (
            <li key={b} className="muncul-gulir-kecil flex gap-2 text-body-s text-ink-3">
              <Ikon nama="info" ukuran={14} className="mt-[3px] shrink-0" />
              {b}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-label-s text-ink-3">
          <span>SEMARuANG · Techcomfest 2027</span>
          <Link href="/data" className="hover:text-ink">
            Data terbuka & sumber aturan
          </Link>
          <Link href="/instansi" className="hover:text-ink">
            Kinerja instansi
          </Link>
          <a href="https://github.com/danariqbalabi/SEMARuANG" target="_blank" rel="noreferrer" className="hover:text-ink">
            Kode sumber
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Kotak kaca standar untuk satu kelompok isi */
export function Panel({
  children,
  className,
  as: Tag = "section",
  ...rest
}: { children: React.ReactNode; className?: string; as?: "section" | "div" | "article" | "aside" } & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={cn("kaca muncul-gulir rounded-[20px]", className)} {...rest}>
      {children}
    </Tag>
  );
}

/** Label kecil di atas kelompok isi (bukan eyebrow dekoratif: menamai isi) */
export function JudulBagian({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={cn("geser-gulir text-h3 text-ink", className)}>
      {children}
    </h2>
  );
}
