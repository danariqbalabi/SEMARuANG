import Link from "next/link";
import { Ikon, type NamaIkon } from "@/components/ikon";
import { Logo } from "@/components/logo";
import { LatarAurora } from "@/components/landing/aurora";
import { FragmenHero } from "@/components/landing/fragmen";
import { CariLokasi } from "@/components/landing/cari-lokasi";
import { KasusSampel } from "@/components/landing/sampel";
import { Denah } from "@/components/landing/denah";
import { DemoLacak, DemoLog } from "@/components/landing/demo";
import { SaatTerlihat } from "@/components/landing/saat-terlihat";
import { BagianPerangkat } from "@/components/landing/bagian-perangkat";
import { Sorot } from "@/components/landing/sorot";
import { LiquidButton, PilButton } from "@/components/ui/liquid-glass-button";

// Halaman depan. Referensi gaya: section fitur Plasmic + komponen 21st.dev (lihat README);
// isi, ilustrasi, dan adegan 3D-nya buatan sendiri. Teks dipangkas; detail muncul saat hover/fokus.

const ATURAN: { nama: string; ikon: NamaIkon; isi: string; dasar: string }[] = [
  { nama: "Zona", ikon: "layers", isi: "Peruntukan lahan di titik itu.", dasar: "RDTR Kota Semarang" },
  { nama: "Sempadan", ikon: "waves", isi: "Jarak bangunan ke tepi sungai, per ruas.", dasar: "Permen PUPR 28/PRT/M/2015" },
  { nama: "Lereng", ikon: "satellite", isi: "Kemiringan tapak dari grid DEMNAS.", dasar: "Keppres 32/1990 (masih diverifikasi)" },
  { nama: "KDB", ikon: "calc", isi: "Luas tapak dibanding luas lahan.", dasar: "RDTR, nilai contoh di demo" },
];

const SUMBER = ["RDTR Kota Semarang", "Permen PUPR 28/PRT/M/2015", "DEMNAS", "Registri PBG (sandbox)"];

const BATASAN = [
  "Registri PBG adalah sandbox; SIMBG belum punya API publik.",
  "Status adalah indikasi, bukan putusan hukum.",
  "Simulator hidrologi bersifat edukatif.",
  "Log terlindungi anchor sampai checkpoint terakhir.",
];

const KOLOM_FOOTER: { judul: string; tautan: { href: string; label: string; luar?: boolean }[] }[] = [
  {
    judul: "Aplikasi",
    tautan: [
      { href: "/peta", label: "Peta audit" },
      { href: "/pra-cek", label: "Pra-cek PBG" },
      { href: "/lapor", label: "Lapor" },
      { href: "/izin-janggal", label: "Izin janggal" },
      { href: "/integritas", label: "Integritas log" },
    ],
  },
  {
    judul: "Keterbukaan",
    tautan: [
      { href: "/data", label: "Data terbuka" },
      { href: "https://github.com/danariqbalabi/SEMARuANG", label: "Kode sumber", luar: true },
    ],
  },
];

/** urutan muncul hero: blur → tajam sambil naik sedikit */
function masuk(tunda: number): React.CSSProperties {
  return { animation: `masuk-kabur 800ms var(--ease-out) ${tunda}ms both` };
}

const judulBesar = "text-[40px] leading-[1.04] font-medium tracking-[-0.03em] text-balance md:text-[56px]";

export default function Beranda() {
  return (
    <main className="relative isolate overflow-x-clip text-white">
      <LatarAurora />

      {/* hero */}
      <section className="relative px-5 pt-20 pb-16 md:pt-28 lg:min-h-[800px] lg:pb-0">
        <FragmenHero />
        <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center text-center">
          <h1 className="text-[46px] leading-[1] font-medium tracking-[-0.035em] text-balance md:text-[76px]">
            {["Mau", "cek"].map((k, i) => (
              <span key={k} className="inline-block" style={masuk(80 + i * 90)}>
                {k}&nbsp;
              </span>
            ))}
            <span className="teks-aurora inline-block" style={masuk(260)}>
              lokasi
            </span>{" "}
            <span className="inline-block" style={masuk(350)}>
              mana?
            </span>
          </h1>
          <p style={masuk(480)} className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-white/60 md:text-[18px]">
            Cek zona, sempadan sungai, lereng, dan KDB bangunan di Kota Semarang. Dihitung terbuka, langsung di browser.
          </p>
          <div style={masuk(600)} className="mt-10 w-full max-w-[580px]">
            <CariLokasi />
          </div>
          <div style={masuk(720)} className="mt-6">
            <KasusSampel />
          </div>
        </div>
      </section>

      {/* sumber aturan & data */}
      <section aria-label="Sumber aturan dan data" className="px-5 pt-8 pb-4 lg:-mt-16">
        <p className="text-center text-label-s text-white/40">Dihitung dari aturan dan data terbuka</p>
        <ul className="mx-auto mt-5 flex max-w-[900px] flex-wrap items-center justify-center gap-x-10 gap-y-3 text-white/55">
          {SUMBER.map((s, i) => (
            <li key={s} style={masuk(900 + i * 80)} className="font-serif text-[19px] tracking-[0.01em] italic">
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* laptop + HP 3D */}
      <BagianPerangkat
        judul={
          <>
            <h2 className={judulBesar}>
              Satu peta untuk <span className="teks-aurora">semua indikasi</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[440px] text-[17px] leading-relaxed text-white/55">
              Buka di laptop untuk menelusuri, pakai HP untuk melapor dari lapangan.
            </p>
          </>
        }
      />

      <div className="mx-auto flex max-w-[1180px] flex-col gap-28 px-5 pt-16 pb-36 md:gap-44">
        <BarisFitur
          judul="Aturan yang bisa dihitung ulang."
          lanjutan="Status ditentukan rumus yang tertulis, bukan AI."
          demo={<Denah kelasKartu="relative mx-3 -mt-12 mb-3 sm:mx-auto sm:max-w-[360px]" />}
          tambahan={<ChipAturan />}
        />
        <BarisFitur
          balik
          judul="Laporan yang punya jejak."
          lanjutan="Lapor tanpa login, dapat kode lacak, dan pantau tenggat instansi."
          demo={<DemoLacak />}
          tambahan={
            <LiquidButton asChild>
              <Link href="/lapor">
                Coba lapor
                <Ikon nama="arrow-right" ukuran={16} />
              </Link>
            </LiquidButton>
          }
        />
        <BarisFitur
          judul="Log yang bisa diperiksa siapa saja."
          lanjutan="Setiap perubahan status dirantai hash, ditandatangani, dan dicatat ke GitHub."
          demo={<DemoLog />}
          tambahan={
            <LiquidButton asChild>
              <Link href="/integritas">
                Cek integritas
                <Ikon nama="arrow-right" ukuran={16} />
              </Link>
            </LiquidButton>
          }
        />
      </div>

      {/* ajakan penutup */}
      <section className="relative px-5 pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[520px] bg-[radial-gradient(55%_60%_at_50%_100%,rgb(108_203_207/0.18),transparent_70%)]"
        />
        <SaatTerlihat className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <h2 className={judulBesar} style={{ animation: "naik 700ms var(--ease-out) both" }}>
            Peta dan aturannya <span className="teks-aurora">terbuka</span>.
          </h2>
          <p
            className="mt-4 max-w-[420px] text-[17px] leading-relaxed text-white/55"
            style={{ animation: "naik 700ms var(--ease-out) 100ms both" }}
          >
            Mulai dari satu alamat. Tanpa akun, tanpa unduhan.
          </p>
          <div
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
            style={{ animation: "naik 700ms var(--ease-out) 200ms both" }}
          >
            <PilButton asChild className="h-12 px-7">
              <Link href="/peta">
                Buka peta audit
                <Ikon nama="arrow-right" ukuran={18} />
              </Link>
            </PilButton>
            <LiquidButton asChild ukuran="lg">
              <Link href="/data">Lihat data terbuka</Link>
            </LiquidButton>
          </div>
        </SaatTerlihat>
      </section>

      <footer className="relative overflow-hidden border-t border-white/[0.06] px-5 pt-16">
        <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="max-w-[360px]">
            <Logo tinggi={56} />
            <p className="mt-4 text-body-s text-white/55">
              Audit publik perizinan bangunan dan tata ruang Kota Semarang. Karya untuk Techcomfest 2027.
            </p>
          </div>
          {KOLOM_FOOTER.map((k) => (
            <nav key={k.judul} aria-label={k.judul}>
              <p className="text-label-s text-white/40">{k.judul}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-body-s">
                {k.tautan.map((t) => (
                  <li key={t.href}>
                    {t.luar ? (
                      <a href={t.href} target="_blank" rel="noreferrer" className="rounded text-white/70 transition-colors hover:text-white">
                        {t.label}
                      </a>
                    ) : (
                      <Link href={t.href} className="rounded text-white/70 transition-colors hover:text-white">
                        {t.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <ul className="mx-auto mt-14 grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-3 border-t border-white/[0.06] pt-8 text-[13px] leading-snug text-white/45 sm:grid-cols-2 lg:grid-cols-4">
          {BATASAN.map((b) => (
            <li key={b} className="flex gap-2">
              <Ikon nama="info" ukuran={14} className="mt-0.5 shrink-0 text-white/30" />
              {b}
            </li>
          ))}
        </ul>

        {/* wordmark raksasa, terpotong di bawah */}
        <div
          aria-hidden
          className="pointer-events-none mt-10 -mb-[4vw] flex justify-center opacity-[0.13] [mask-image:linear-gradient(to_bottom,black_20%,transparent_85%)] select-none"
        >
          <Logo tinggi="auto" className="w-[88vw] max-w-[1400px] grayscale" />
        </div>
      </footer>
    </main>
  );
}

function BarisFitur({
  judul,
  lanjutan,
  demo,
  tambahan,
  balik = false,
}: {
  judul: string;
  lanjutan: string;
  demo: React.ReactNode;
  tambahan?: React.ReactNode;
  balik?: boolean;
}) {
  return (
    <SaatTerlihat
      className={`grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:gap-20 ${
        balik ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      }`}
    >
      <div
        className={`flex flex-col items-start ${balik ? "lg:order-2" : ""}`}
        style={{ animation: "naik 700ms var(--ease-out) both" }}
      >
        {/* judul dua nada: kalimat utama terang, penjelasannya menyambung redup */}
        <h2 className="text-[32px] leading-[1.12] font-medium tracking-[-0.025em] text-balance md:text-[40px]">
          {judul} <span className="text-white/40">{lanjutan}</span>
        </h2>
        {tambahan && <div className="mt-9">{tambahan}</div>}
      </div>
      <Sorot className="rounded-[18px]">
        <div
          className="rounded-[18px] border border-white/[0.06] bg-white/[0.02] p-1.5 sm:p-2.5"
          style={{ animation: "naik 800ms var(--ease-out) 150ms both" }}
        >
          <div className="bingkai-aurora rounded-[12px] p-2 sm:p-6">
            <div className="relative overflow-hidden rounded-[10px] bg-[#0d1719] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
              {demo}
            </div>
          </div>
        </div>
      </Sorot>
    </SaatTerlihat>
  );
}

function ChipAturan() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Aturan yang dihitung">
      {ATURAN.map((a) => (
        <li key={a.nama} className="group relative">
          <button
            type="button"
            aria-describedby={`aturan-${a.nama}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-white/75 transition-colors duration-fast hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ccbcf]"
          >
            <Ikon nama={a.ikon} ukuran={15} />
            {a.nama}
          </button>
          <span
            id={`aturan-${a.nama}`}
            role="tooltip"
            className="kaca-pekat pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-[230px] translate-y-1 rounded-xl p-3 text-left text-[13px] leading-snug opacity-0 transition-[opacity,translate] duration-fast ease-out group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <span className="block text-ink">{a.isi}</span>
            <span className="mt-1 block text-ink-3">{a.dasar}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
