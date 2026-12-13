import Link from "next/link";
import { Ikon } from "@/components/ikon";
import { LatarAurora } from "@/components/landing/aurora";
import { KonturHero } from "@/components/landing/kontur-hero";
import { LatarPola } from "@/components/landing/latar-pola";
import { KakiSitus } from "@/components/app/kaki";
import { CariLokasi } from "@/components/landing/cari-lokasi";
import { KasusSampel } from "@/components/landing/sampel";
import { Denah } from "@/components/landing/denah";
import { DemoLacak, DemoLog } from "@/components/landing/demo";
import { SaatTerlihat } from "@/components/landing/saat-terlihat";
import { BagianPerangkat } from "@/components/landing/bagian-perangkat";
import { Sorot } from "@/components/landing/sorot";
import { ChipAturan } from "@/components/landing/chip-aturan";
import { AlurDemo } from "@/components/landing/alur-demo";
import { LiquidButton, PilButton } from "@/components/ui/liquid-glass-button";

// Halaman depan. Referensi gaya: section fitur Plasmic + komponen 21st.dev (lihat README);
// isi, ilustrasi, dan adegan 3D-nya buatan sendiri. Teks dipangkas; detail muncul saat hover/fokus.

const SUMBER = ["RDTR Kota Semarang", "Permen PUPR 28/PRT/M/2015", "DEMNAS", "Registri PBG"];


/** urutan muncul hero: blur → tajam sambil naik sedikit */
function masuk(tunda: number): React.CSSProperties {
  return { animation: `masuk-kabur 800ms var(--ease-out) ${tunda}ms both` };
}

const judulBesar = "text-[40px] leading-[1.04] font-medium tracking-[-0.03em] text-balance md:text-[56px]";

export default function Beranda() {
  return (
    // -mt = tinggi header: hero (aurora + kontur) menembus ke belakang header kaca
    <main className="relative isolate -mt-[68px] overflow-x-clip text-white">
      <LatarAurora />
      <LatarPola />

      {/* hero */}
      <section className="relative flex items-center px-5 pt-[148px] pb-16 md:pt-[180px] lg:min-h-[calc(100svh-192px)] lg:pt-[132px] lg:pb-12">
        <KonturHero />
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
            Audit publik izin bangunan dan tata ruang Kota Semarang: cek zona, sempadan sungai, lereng, dan KDB, tandai izin yang janggal, dan kawal laporan warga sampai ditindaklanjuti.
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
      <section aria-label="Sumber aturan dan data" className="px-5 pt-8 pb-4">
        <p className="text-center text-label-s text-white/40">Dihitung dari aturan dan data terbuka</p>
        <ul className="mx-auto mt-5 flex max-w-[900px] flex-wrap items-center justify-center gap-x-10 gap-y-3 text-white/55">
          {SUMBER.map((s, i) => (
            <li key={s} style={masuk(900 + i * 80)} className="font-serif text-[19px] tracking-[0.01em] italic">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <AlurDemo />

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
          className="pointer-events-none absolute inset-x-0 -bottom-40 -z-10 h-[720px] bg-[radial-gradient(45%_45%_at_50%_50%,rgb(108_203_207/0.14),transparent_100%)]"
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

      <KakiSitus />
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
