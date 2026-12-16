import { Ikon, type NamaIkon } from "../ikon";
import { JudulTerungkap } from "./judul-terungkap";
import { SaatTerlihat } from "./saat-terlihat";

// "Kenapa" sebelum "bagaimana": bukti dampak (banjir Meteseh) + dua masalah tata kelola.
// Fakta dan tautan berita sama dengan docs/PRD.md bagian "Masalah dan bukti".

const BANJIR = [
  {
    tanggal: "6 Jan 2023",
    isi: "Tanggul Sungai Babon jebol, banjir ±2,5 m, dua orang meninggal.",
    sumber: "https://www.detik.com/jateng/berita/d-6503824/petaka-tanggul-jebol-picu-banjir-tewaskan-2-warga-tembalang-semarang",
  },
  {
    tanggal: "11 Des 2024",
    isi: "Tanggul Kali Tunggu jebol ±20 m, air masuk perumahan.",
    sumber: "https://www.detik.com/jateng/berita/d-7682476/banjir-setinggi-dada-di-meteseh-semarang-gegara-tanggul-sungai-jebol",
  },
  {
    tanggal: "14 Des 2025",
    isi: "Limpasan Kali Babon kembali masuk Perumahan Dinar Indah.",
    sumber: "https://www.detik.com/jateng/berita/d-8259277/hujan-deras-di-semarang-perumahan-dinar-indah-kebanjiran-lagi",
  },
];

const MASALAH: { ikon: NamaIkon; judul: string; isi: string }[] = [
  {
    ikon: "file-alert",
    judul: "Izin sulit diuji publik",
    isi: "Warga tidak bisa mengecek apakah PBG terbit di zona dan sempadan yang benar. Di celah inilah maladministrasi dan suap bisa terjadi.",
  },
  {
    ikon: "hash",
    judul: "Biaya kabur, laporan tanpa jejak",
    isi: "Pemohon yang tidak tahu retribusi resmi rentan dimintai pungutan. Laporan warga dan respons instansi jarang tercatat terbuka.",
  },
];

export function Masalah() {
  return (
    <section aria-labelledby="judul-masalah" className="px-5 pt-24">
      <SaatTerlihat className="mx-auto flex max-w-[1180px] flex-col gap-10">
        <div className="flex max-w-[720px] flex-col gap-4" style={{ animation: "naik 700ms var(--ease-out) both" }}>
          <p className="text-label-s tracking-[0.08em] text-[#6ccbcf] uppercase">Kenapa perlu</p>
          <JudulTerungkap
            id="judul-masalah"
            className="text-[34px] leading-[1.08] font-medium tracking-[-0.03em] text-balance md:text-[46px]"
            bagian={[
              { teks: "Izin bangunan yang tidak bisa diperiksa,", warna: "#ffffff" },
              { teks: "dampaknya ditanggung warga.", warna: "var(--color-status-pelanggaran-fg)" },
            ]}
          />
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* bukti dampak */}
          <article
            className="relative flex flex-col justify-center gap-7 overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8"
            style={{ animation: "naik 800ms var(--ease-out) 100ms both" }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-24 -bottom-32 size-[380px] rounded-full bg-[radial-gradient(closest-side,rgb(240_140_115/0.14),transparent)]"
            />
            <div className="relative flex items-end gap-4">
              <span className="text-[88px] leading-[0.8] font-medium tracking-[-0.06em] text-[var(--color-status-pelanggaran-fg)] tabular-nums">3×</span>
              <span className="pb-1 text-[17px] leading-snug text-white/75">
                banjir dalam tiga tahun
                <span className="block text-white/45">Meteseh, Tembalang, di hilir Sungai Babon</span>
              </span>
            </div>
            <div className="relative flex flex-col gap-3 border-t border-white/[0.07] pt-7">
              <ol className="relative flex flex-col">
                {BANJIR.map((b, i) => (
                  <li key={b.tanggal} className="grid grid-cols-[16px_minmax(0,1fr)] gap-x-4">
                    <span className="flex flex-col items-center">
                      <span className="mt-1.5 size-2.5 rounded-full bg-[var(--color-status-pelanggaran-fg)] shadow-[0_0_0_4px_rgb(240_140_115/0.15)]" />
                      {i < BANJIR.length - 1 && <span className="w-px flex-1 bg-white/10" />}
                    </span>
                    <p className="pb-5 text-[15px] leading-relaxed text-white/65">
                      <span className="mr-2 tabular-nums text-white">{b.tanggal}</span>
                      {b.isi}{" "}
                      <a
                        href={b.sumber}
                        target="_blank"
                        rel="noreferrer"
                        className="whitespace-nowrap text-white/40 underline-offset-2 hover:text-white/80 hover:underline"
                      >
                        sumber
                      </a>
                    </p>
                  </li>
                ))}
              </ol>
              <p className="relative text-[14px] text-white/45">
                Pemkot kini menyiapkan{" "}
                <a
                  href="https://jateng.antaranews.com/berita/528153/relokasi-warga-dinar-indah-tidak-lagi-ke-rumah-susun"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/65 underline underline-offset-2 hover:text-white"
                >
                  relokasi warga Dinar Indah
                </a>
                .
              </p>
            </div>
          </article>

          <div className="flex flex-col gap-4">
            {MASALAH.map((m, i) => (
              <article
                key={m.judul}
                className="flex flex-1 flex-col gap-3 rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7"
                style={{
                  animation: `naik 800ms var(--ease-out) ${200 + i * 100}ms both`,
                }}
              >
                <span className="flex size-10 items-center justify-center rounded-[12px] bg-white/[0.06] text-white/75">
                  <Ikon nama={m.ikon} ukuran={19} />
                </span>
                <h3 className="text-[20px] leading-tight font-medium text-white">{m.judul}</h3>
                <p className="text-[15px] leading-relaxed text-white/55">{m.isi}</p>
              </article>
            ))}
          </div>
        </div>

        <p
          className="-mt-4 flex flex-wrap items-center justify-center gap-2 text-[13px] text-white/45"
          style={{ animation: "naik 800ms var(--ease-out) 400ms both" }}
        >
          SEMARuANG menjawab
          {["SDG 16.5 antikorupsi", "SDG 16.6 lembaga akuntabel", "SDG 16.7 keputusan partisipatif"].map((s) => (
            <span key={s} className="rounded-full border border-white/10 px-2.5 py-0.5 text-white/70">
              {s}
            </span>
          ))}
        </p>
      </SaatTerlihat>
    </section>
  );
}
