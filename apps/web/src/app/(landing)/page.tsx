import Link from "next/link";
import { Ikon } from "@/components/ikon";
import { CariLokasi } from "@/components/landing/cari-lokasi";
import { Denah } from "@/components/landing/denah";
import { StatusBadge, type NadaStatus } from "@/components/status";
import { TautanTombol } from "@/components/tombol";

// Isi diambil dari docs/PRD.md (ringkasan, M1–M6, tabel seed, batasan). Kasus sampel fiktif.

const SAMPEL: { kode: string; nama: string; kecamatan: string; status: NadaStatus }[] = [
  { kode: "A", nama: "Klaster hunian hulu Babon", kecamatan: "Tembalang", status: "indikasi_pelanggaran" },
  { kode: "B", nama: "Ruko lereng timur", kecamatan: "Banyumanik", status: "indikasi_maladministrasi" },
  { kode: "C", nama: "Hunian kos 4 lantai", kecamatan: "Tembalang", status: "perlu_verifikasi" },
  { kode: "D", nama: "Kawasan komersial", kecamatan: "Banyumanik", status: "patuh" },
  { kode: "E", nama: "Normalisasi saluran dan RTH", kecamatan: "Pedurungan", status: "selesai" },
];

const ATURAN = [
  {
    nama: "Zona tata ruang",
    isi: "Titik dicocokkan dengan peta zona RDTR: lindung atau resapan, permukiman, dan rawan bencana.",
    dasar: "RDTR Kota Semarang",
    glyph: <GlyphZona />,
  },
  {
    nama: "Sempadan sungai",
    isi: "Jarak efektif ke tepi palung dibandingkan sempadan minimum ruas itu: 3, 10, 15, atau 30 meter, tergantung tanggul dan kedalaman.",
    dasar: "Permen PUPR 28/PRT/M/2015",
    glyph: <GlyphSempadan />,
  },
  {
    nama: "Kemiringan lereng",
    isi: "Dihitung dari model elevasi DEMNAS. Lereng di atas 40% ditandai sebagai kriteria kawasan lindung.",
    dasar: "Keppres 32/1990, masih diverifikasi",
    glyph: <GlyphLereng />,
  },
  {
    nama: "Koefisien dasar bangunan",
    isi: "Luas tapak yang digambar di atas citra dibagi luas lahan, lalu dibandingkan dengan batas zona.",
    dasar: "RDTR, di demo memakai nilai contoh",
    glyph: <GlyphKdb />,
  },
];

const JEJAK = [
  { nama: "Terpantau", isi: "Laporan masuk tanpa login dan langsung dapat kode lacak." },
  { nama: "Sinyal anomali", isi: "Dua laporan unik atau lebih dalam radius 250 m." },
  { nama: "Verifikasi dinas", isi: "Instansi punya 5 hari kerja. Hitung mundurnya terlihat publik." },
  { nama: "Klarifikasi", isi: "Dinas atau pengembang mengunggah hak jawab: PBG sah, kajian, atau teguran." },
  { nama: "Selesai", isi: "Atau ditindaklanjuti. Setiap perubahan tercatat di log berantai." },
];

const BATASAN = [
  "Registri PBG di sini adalah sandbox, karena SIMBG belum menyediakan API publik.",
  "Status adalah indikasi berbasis data simulasi, bukan putusan hukum. Keputusan tetap di instansi berwenang.",
  "Simulator dampak hidrologi bersifat edukatif dan berlaku untuk daerah tangkapan kecil.",
  "Log audit terlindungi anchor sampai checkpoint terakhir; entri sesudahnya belum.",
];

export default function Beranda() {
  return (
    <main>
      {/* Hero: satu pertanyaan */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-14 px-5 pt-14 pb-20 md:px-10 md:pt-20 xl:grid-cols-[1.05fr_1fr] xl:items-center xl:gap-20 xl:pb-44">
        <div className="flex flex-col gap-8">
          <h1 className="font-serif text-[clamp(60px,10vw,128px)] leading-[0.9] tracking-[-0.035em]">
            Mau cek lokasi mana?
          </h1>
          <p className="max-w-[34rem] text-body-l text-ink-2">
            SEMARuANG memeriksa zona tata ruang, jarak ke sungai, kemiringan lereng, dan luas tapak
            bangunan di Kota Semarang. Aturannya tertulis terbuka, jadi siapa pun bisa menelusuri
            angkanya.
          </p>
          <CariLokasi />
        </div>
        <Denah />
      </section>

      {/* Kasus sampel */}
      <section aria-labelledby="judul-sampel" className="border-y border-line bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 py-14 md:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="judul-sampel" className="font-serif text-h2">
              Belum punya alamat? Buka kasus sampel.
            </h2>
            <p className="max-w-sm text-body-s text-ink-3">
              Lima proyek rekaan, satu untuk tiap status, di koridor Semarang Atas.
            </p>
          </div>
          <ul className="grid divide-y divide-line border-t border-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {SAMPEL.map((s) => (
              <li key={s.kode} className="sm:border-b sm:border-line lg:border-b-0">
                <Link
                  href={`/peta?proyek=${s.kode.toLowerCase()}`}
                  className="group grid h-full grid-cols-[40px_1fr] items-start gap-x-4 gap-y-3 py-5 transition-colors duration-fast ease-out hover:bg-inset/60 sm:flex sm:flex-col sm:gap-4 sm:px-5 sm:py-6 lg:first:pl-0"
                >
                  <span className="row-span-2 font-serif text-[44px] leading-none text-ink-3 sm:text-[56px] transition-colors duration-fast ease-out group-hover:text-accent">
                    {s.kode}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-h3">{s.nama}</span>
                    <span className="text-body-s text-ink-3">{s.kecamatan}</span>
                  </span>
                  <StatusBadge status={s.status} className="col-start-2 justify-self-start sm:mt-auto sm:self-start" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Empat aturan, gaya legenda peta */}
      <section aria-labelledby="judul-aturan" className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-12 px-5 py-20 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="judul-aturan" className="font-serif text-[44px] leading-[46px] tracking-[-0.02em] md:text-[56px] md:leading-[56px]">
            Empat aturan, satu rumus terbuka.
          </h2>
          <p className="mt-5 max-w-md text-body-l text-ink-2">
            Status ditentukan aturan yang tertulis di kode, bukan oleh AI. Setiap angka di hasil bisa
            dibuka sampai ke rumus dan pasalnya.
          </p>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {ATURAN.map((a) => (
            <div key={a.nama} className="grid grid-cols-[64px_1fr] gap-x-6 gap-y-2 py-7 sm:grid-cols-[72px_1fr_auto]">
              <div className="row-span-2 text-ink sm:row-span-1">{a.glyph}</div>
              <div className="flex flex-col gap-2">
                <dt className="text-h3">{a.nama}</dt>
                <dd className="max-w-[46ch] text-body-m text-ink-2">{a.isi}</dd>
              </div>
              <dd className="text-body-s text-ink-3 sm:max-w-[15ch] sm:text-right">{a.dasar}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Jejak laporan: memang berurutan, jadi pakai nomor */}
      <section aria-labelledby="judul-jejak" className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 lg:py-28">
          <h2 id="judul-jejak" className="max-w-3xl font-serif text-[44px] leading-[46px] tracking-[-0.02em] md:text-[56px] md:leading-[56px]">
            Setiap laporan punya jejak, setiap jawaban instansi tercatat.
          </h2>
          <ol className="relative mt-14 grid gap-8 lg:grid-cols-5 lg:gap-6">
            <span aria-hidden className="absolute top-[18px] right-[10%] left-[18px] hidden h-px bg-line-strong lg:block" />
            {JEJAK.map((j, i) => (
              <li key={j.nama} className="relative grid content-start grid-cols-[36px_1fr] gap-4 lg:grid-cols-1">
                <span className="relative z-10 flex size-9 items-center justify-center rounded-full border border-line-strong bg-surface font-mono text-data-m text-ink">
                  {i + 1}
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-h3">{j.nama}</span>
                  <span className="text-body-s text-ink-2">{j.isi}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-col gap-5 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
            <p className="flex max-w-2xl gap-3 text-body-m text-ink-2">
              <Ikon nama="shield-check" className="mt-0.5 shrink-0 text-accent" />
              Rantai log di-hash, ditandatangani, lalu dicatat ke repositori publik. Siapa pun bisa
              memeriksa ulang dari browser apakah ada entri yang diubah.
            </p>
            <TautanTombol href="/integritas" varian="secondary" ikon={null}>
              Cek integritas log
            </TautanTombol>
          </div>
        </div>
      </section>

      {/* Penutup gelap: jembatan ke gaya Atlas di layar kerja */}
      <footer data-theme="dark" className="relative isolate overflow-hidden bg-canvas text-ink">
        <div aria-hidden className="kontur absolute -inset-[10%] -z-10 opacity-80" />
        <div className="mx-auto grid max-w-[1280px] gap-14 px-5 pt-20 pb-12 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:pt-28">
          <div className="flex flex-col items-start gap-8">
            <p className="font-serif text-[44px] leading-[46px] tracking-[-0.02em] md:text-[64px] md:leading-[64px]">
              Peta dan aturannya terbuka. Silakan periksa sendiri.
            </p>
            <TautanTombol href="/peta">Buka peta audit</TautanTombol>
          </div>
          <div>
            <h2 className="text-label-m text-ink-2">Batasan yang perlu diketahui</h2>
            <ul className="mt-4 flex flex-col gap-3 text-body-s text-ink-3">
              {BATASAN.map((b) => (
                <li key={b} className="flex gap-3">
                  <Ikon nama="info" ukuran={16} className="mt-0.5 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-6 text-body-s text-ink-3 md:px-10">
          <span>SEMARuANG, audit publik perizinan bangunan Kota Semarang.</span>
          <Link href="/data" className="hover:text-ink">
            Data terbuka
          </Link>
        </div>
      </footer>
    </main>
  );
}

/* ---- glyph legenda (56 px, garis 1.5) ---- */

function Glyph({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 56 56" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

function GlyphZona() {
  return (
    <Glyph>
      <path d="M6 14 L30 6 L50 18 L46 44 L18 50 L8 36 Z" />
      <path d="M30 6 L28 30 L46 44 M28 30 L8 36" strokeOpacity=".45" />
      <circle cx="36" cy="22" r="3.5" fill="var(--color-accent-default)" stroke="none" />
    </Glyph>
  );
}

function GlyphSempadan() {
  return (
    <Glyph>
      <path d="M14 2 C 8 20, 20 34, 12 54" stroke="var(--color-status-patuh-fg)" strokeWidth="5" strokeLinecap="round" />
      <path d="M32 2 C 26 20, 38 34, 30 54" strokeDasharray="3 4" />
      <path d="M17 28 L32 28 M17 24 L17 32 M32 24 L32 32" stroke="var(--color-status-pelanggaran-fg)" />
      <rect x="38" y="20" width="14" height="16" />
    </Glyph>
  );
}

function GlyphLereng() {
  return (
    <Glyph>
      <path d="M4 48 L52 48 L52 12 Z" />
      <path d="M16 48 L52 21 M28 48 L52 30 M40 48 L52 39" strokeOpacity=".45" />
      <path d="M36 48 A 16 16 0 0 0 34.8 41.9" />
    </Glyph>
  );
}

function GlyphKdb() {
  return (
    <Glyph>
      <rect x="6" y="6" width="44" height="44" strokeDasharray="4 4" />
      <rect x="14" y="14" width="24" height="28" fill="var(--color-accent-subtle)" />
    </Glyph>
  );
}
