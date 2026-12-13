import Link from "next/link";
import { Ikon, type NamaIkon } from "@/components/ikon";
import { TautanTombol } from "@/components/tombol";
import { LatarAurora } from "@/components/landing/aurora";
import { FragmenHero } from "@/components/landing/fragmen";
import { CariLokasi } from "@/components/landing/cari-lokasi";
import { KasusSampel } from "@/components/landing/sampel";
import { Denah } from "@/components/landing/denah";
import { DemoLacak, DemoLog } from "@/components/landing/demo";
import { SaatTerlihat } from "@/components/landing/saat-terlihat";
import { PratinjauPeta } from "@/components/landing/pratinjau-peta";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

// Halaman depan. Referensi gaya: section fitur Plasmic (malam, berkas cahaya, fragmen UI melayang),
// tapi isi, ilustrasi, dan komponennya buatan sendiri. Teks dipangkas; detail muncul saat hover/fokus.

const ATURAN: { nama: string; ikon: NamaIkon; isi: string; dasar: string }[] = [
  { nama: "Zona", ikon: "layers", isi: "Peruntukan lahan di titik itu.", dasar: "RDTR Kota Semarang" },
  {
    nama: "Sempadan",
    ikon: "waves",
    isi: "Jarak bangunan ke tepi sungai, per ruas.",
    dasar: "Permen PUPR 28/PRT/M/2015",
  },
  {
    nama: "Lereng",
    ikon: "satellite",
    isi: "Kemiringan tapak dari grid DEMNAS.",
    dasar: "Keppres 32/1990 (masih diverifikasi)",
  },
  { nama: "KDB", ikon: "calc", isi: "Luas tapak dibanding luas lahan.", dasar: "RDTR, nilai contoh di demo" },
];

const BATASAN = [
  "Registri PBG adalah sandbox; SIMBG belum punya API publik.",
  "Status adalah indikasi, bukan putusan hukum.",
  "Simulator hidrologi bersifat edukatif.",
  "Log terlindungi anchor sampai checkpoint terakhir.",
];

/** urutan muncul hero: blur → tajam sambil naik sedikit */
function masuk(tunda: number): React.CSSProperties {
  return { animation: `masuk-kabur 800ms var(--ease-out) ${tunda}ms both` };
}

export default function Beranda() {
  return (
    <main className="relative isolate overflow-hidden text-white">
      <LatarAurora />

      {/* hero */}
      <section className="relative px-5 pt-24 pb-20 md:pt-32 lg:min-h-[820px] lg:pb-0">
        <FragmenHero />
        <div className="relative z-10 mx-auto flex max-w-[720px] flex-col items-center text-center">
          <p style={masuk(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white/70 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#7fb685] shadow-[0_0_10px_#7fb685]" aria-hidden />
            Audit publik perizinan Kota Semarang
          </p>
          <h1 className="text-[44px] leading-[1.02] font-medium tracking-[-0.03em] text-balance md:text-[68px]">
            {["Mau", "cek"].map((k, i) => (
              <span key={k} className="inline-block" style={masuk(120 + i * 90)}>
                {k}&nbsp;
              </span>
            ))}
            <span className="teks-aurora inline-block" style={masuk(300)}>
              lokasi
            </span>{" "}
            <span className="inline-block" style={masuk(390)}>
              mana?
            </span>
          </h1>
          <p style={masuk(520)} className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-white/60">
            Zona, sempadan sungai, lereng, dan KDB dihitung terbuka, langsung di browser.
          </p>
          <div style={masuk(640)} className="mt-9 w-full max-w-[560px]">
            <CariLokasi />
          </div>
          <div style={masuk(760)} className="mt-6">
            <KasusSampel />
          </div>
        </div>
      </section>

      {/* kartu peta miring yang tegak saat di-scroll */}
      <section className="-mt-24 md:-mt-48">
        <ContainerScroll
          titleComponent={
            <h2 className="mb-14 text-[36px] leading-[1.05] font-medium tracking-[-0.025em] text-balance md:mb-20 md:text-[56px]">
              Satu peta untuk <span className="teks-aurora">semua indikasi</span>
              <span className="mx-auto mt-4 block max-w-[440px] text-[17px] leading-relaxed font-normal tracking-normal text-white/60">
                Pin proyek, koridor sempadan, dan zona RDTR dalam satu layar.
              </span>
            </h2>
          }
        >
          <PratinjauPeta />
        </ContainerScroll>
      </section>

      <div className="mx-auto flex max-w-[1180px] flex-col gap-28 px-5 pb-32 md:gap-40">
        <BarisFitur
          ikon="calc"
          judul={
            <>
              Aturan yang bisa <span className="teks-aurora">dihitung ulang</span>
            </>
          }
          isi="Status ditentukan rumus yang tertulis, bukan AI."
          demo={<Denah kelasKartu="relative mx-3 -mt-12 mb-3 sm:mx-auto sm:max-w-[360px]" />}
          tambahan={<ChipAturan />}
        />
        <BarisFitur
          balik
          ikon="camera"
          judul={
            <>
              Laporan yang punya <span className="teks-aurora">jejak</span>
            </>
          }
          isi="Lapor tanpa login, dapat kode lacak, dan pantau tenggat instansi."
          demo={<DemoLacak />}
          tambahan={
            <TautanTombol href="/lapor" varian="secondary" className="rounded-full">
              Coba lapor
            </TautanTombol>
          }
        />
        <BarisFitur
          ikon="shield-check"
          judul={
            <>
              Log yang bisa <span className="teks-aurora">diperiksa siapa saja</span>
            </>
          }
          isi="Setiap perubahan status dirantai hash, ditandatangani, dan dicatat ke GitHub."
          demo={<DemoLog />}
          tambahan={
            <TautanTombol href="/integritas" varian="secondary" className="rounded-full">
              Cek integritas
            </TautanTombol>
          }
        />
      </div>

      <footer className="relative border-t border-white/[0.06] px-5 pt-24 pb-12">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(60%_70%_at_50%_100%,rgb(108_203_207/0.16),transparent_70%)]"
          aria-hidden
        />
        <div className="mx-auto flex max-w-[1180px] flex-col items-center text-center">
          <h2 className="text-[36px] leading-[1.05] font-medium tracking-[-0.025em] md:text-[52px]">
            Peta dan aturannya <span className="teks-aurora">terbuka</span>.
          </h2>
          <TautanTombol href="/peta" className="mt-8 rounded-full">
            Buka peta audit
          </TautanTombol>

          <ul className="mt-20 grid w-full grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-3 border-t border-white/[0.06] pt-8 text-left text-[13px] leading-snug text-white/45 sm:grid-cols-2 lg:grid-cols-4">
            {BATASAN.map((b) => (
              <li key={b} className="flex gap-2">
                <Ikon nama="info" ukuran={14} className="mt-0.5 shrink-0 text-white/30" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex w-full items-center justify-between text-[13px] text-white/40">
            <span>SEMARuANG · Techcomfest 2027</span>
            <Link href="/data" className="rounded text-white/60 underline-offset-4 hover:text-white hover:underline">
              Data terbuka
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function BarisFitur({
  ikon,
  judul,
  isi,
  demo,
  tambahan,
  balik = false,
}: {
  ikon: NamaIkon;
  judul: React.ReactNode;
  isi: string;
  demo: React.ReactNode;
  tambahan?: React.ReactNode;
  balik?: boolean;
}) {
  return (
    <SaatTerlihat
      className={`grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:gap-16 ${
        balik ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      }`}
    >
      <div
        className={`flex flex-col items-start ${balik ? "lg:order-2" : ""}`}
        style={{ animation: "naik 700ms var(--ease-out) both" }}
      >
        <span className="bingkai-aurora grid size-11 place-items-center rounded-xl text-[#0a1215] shadow-[0_8px_30px_-8px_rgb(108_203_207/0.6)]">
          <Ikon nama={ikon} ukuran={22} />
        </span>
        <h2 className="mt-6 text-[36px] leading-[1.05] font-medium tracking-[-0.025em] text-balance md:text-[44px]">
          {judul}
        </h2>
        <p className="mt-4 max-w-[400px] text-[17px] leading-relaxed text-white/60">{isi}</p>
        {tambahan && <div className="mt-8">{tambahan}</div>}
      </div>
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
