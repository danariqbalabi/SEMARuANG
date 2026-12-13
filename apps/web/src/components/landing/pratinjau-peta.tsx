import { Ikon, type NamaIkon } from "../ikon";
import { StatusBadge, StatusPin } from "../status";
import { SaatTerlihat } from "./saat-terlihat";
import { SAMPEL } from "./sampel";

// Pratinjau layar Peta audit (statis) untuk kartu scroll di landing.
// Zona, sungai, dan posisi pin digambar ulang secara bebas; bukan koordinat asli (data simulasi).
// SVG pakai preserveAspectRatio="none" biar persen posisi pin/label = koordinat SVG; garis tetap tipis lewat non-scaling-stroke.

const SUNGAI = "M380 -20 C 340 150, 440 300, 395 460 S 350 600, 370 660";

const ZONA: { kode: string; d: string; isi: string; label: [number, number] }[] = [
  { kode: "RS-1", d: "M0 0 L330 0 C 300 120, 330 200, 300 280 L0 300 Z", isi: "rgb(127 182 133 / 0.09)", label: [12, 14] },
  { kode: "PL-1", d: "M0 300 L300 280 C 280 380, 300 520, 320 620 L0 620 Z", isi: "rgb(127 182 133 / 0.16)", label: [8, 88] },
  { kode: "R-1", d: "M480 0 L1000 0 L1000 360 L640 380 C 560 300, 520 160, 480 0 Z", isi: "rgb(214 190 140 / 0.07)", label: [88, 10] },
  { kode: "K-1", d: "M640 380 L1000 360 L1000 620 L460 620 C 470 520, 560 420, 640 380 Z", isi: "rgb(157 176 245 / 0.09)", label: [90, 90] },
];

const PIN: Record<string, [number, number]> = {
  A: [45, 40],
  B: [72, 22],
  C: [31, 72],
  D: [82, 76],
  E: [17, 46],
};

export function PratinjauPeta() {
  return (
    <SaatTerlihat className="flex h-full text-ink">
      {/* panel samping: hasil cari */}
      <aside className="hidden w-[270px] shrink-0 flex-col gap-4 border-r border-line bg-surface/70 p-4 md:flex">
        <div className="flex items-center gap-2.5 rounded-full border border-line bg-inset px-3.5 py-2 text-body-s">
          <Ikon nama="search" ukuran={16} className="text-ink-3" />
          <span className="text-ink">Tembalang</span>
          <span className="ml-auto h-4 w-px animate-[kedip_1.1s_steps(1)_infinite] bg-accent" aria-hidden />
        </div>
        <p className="text-label-s text-ink-3">5 proyek di area ini</p>
        <ul className="flex flex-col gap-1">
          {SAMPEL.map((s, i) => (
            <li
              key={s.kode}
              className={`flex items-center gap-3 rounded-[10px] px-2.5 py-2 ${
                s.kode === "A" ? "bg-white/[0.05] ring-1 ring-white/[0.08]" : ""
              }`}
              style={{ animation: `muncul-pudar 300ms var(--ease-out) ${200 + i * 80}ms both` }}
            >
              <StatusPin status={s.status} aktif={s.kode === "A"} className="scale-[0.8]" />
              <span className="min-w-0">
                <span className="block truncate text-label-m text-ink">{s.nama}</span>
                <span className="block text-label-s text-ink-3">
                  Proyek {s.kode}, {s.kecamatan}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-auto flex items-center gap-2 rounded-[10px] bg-[var(--color-status-verifikasi-bg)] px-3 py-2 text-label-s text-[var(--color-status-verifikasi-fg)]">
          <Ikon nama="info" ukuran={14} />
          Dataset simulasi
        </p>
      </aside>

      {/* peta */}
      <div className="relative min-w-0 flex-1 overflow-hidden bg-[var(--color-map-land)]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[color-mix(in_oklab,var(--color-accent-default)_16%,transparent)]"
          style={{ maskImage: "url(/kontur.svg)", maskSize: "cover", WebkitMaskImage: "url(/kontur.svg)", WebkitMaskSize: "cover" }}
        />
        <svg viewBox="0 0 1000 620" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {ZONA.map((z, i) => (
            <path
              key={z.kode}
              d={z.d}
              fill={z.isi}
              stroke="rgb(238 240 234 / 0.1)"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
              style={{ animation: `muncul-pudar 600ms var(--ease-out) ${i * 90}ms both` }}
            />
          ))}
          {/* jalan */}
          <g fill="none" stroke="rgb(238 240 234 / 0.07)" strokeWidth="5" vectorEffect="non-scaling-stroke">
            <path d="M0 210 C 250 230, 600 170, 1000 200" vectorEffect="non-scaling-stroke" />
            <path d="M700 0 C 690 200, 760 420, 720 620" vectorEffect="non-scaling-stroke" />
          </g>
          {/* koridor sempadan (RB-1) + sungai + arus */}
          <path d={SUNGAI} fill="none" stroke="var(--color-status-patuh-fg)" strokeOpacity=".1" strokeWidth="90" />
          <path d={SUNGAI} fill="none" stroke="var(--color-map-water)" strokeWidth="18" strokeLinecap="round" />
          <path
            d={SUNGAI}
            fill="none"
            stroke="var(--color-status-patuh-fg)"
            strokeOpacity=".55"
            strokeWidth="1.5"
            strokeDasharray="3 14"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-[alir_1.6s_linear_infinite]"
          />
        </svg>

        {/* label kode zona */}
        {[...ZONA.map((z) => ({ kode: z.kode, pos: z.label })), { kode: "RB-1", pos: [36, 12] as [number, number] }].map((z) => (
          <span
            key={z.kode}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-[6px] bg-black/25 px-1.5 py-0.5 tabular-nums text-[11px] text-ink-3"
            style={{ left: `${z.pos[0]}%`, top: `${z.pos[1]}%` }}
          >
            {z.kode}
          </span>
        ))}

        {/* pin jatuh satu per satu */}
        {SAMPEL.map((s, i) => {
          const [x, y] = PIN[s.kode]!;
          return (
            <span
              key={s.kode}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%`, animation: `jatuh 520ms var(--ease-out) ${500 + i * 120}ms both` }}
            >
              {s.kode === "A" && (
                <span
                  aria-hidden
                  className="absolute inset-0 animate-[denyut_2.2s_var(--ease-out)_1.4s_infinite] rounded-full bg-[var(--color-status-pelanggaran-fg)]"
                />
              )}
              <StatusPin status={s.status} aktif={s.kode === "A"} className="relative" />
            </span>
          );
        })}

        {/* alat peta */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {(
            [
              { nama: "Zona", ikon: "layers", nyala: true },
              { nama: "Sempadan", ikon: "waves", nyala: true },
              { nama: "Satelit", ikon: "satellite", nyala: false },
            ] satisfies { nama: string; ikon: NamaIkon; nyala: boolean }[]
          ).map((l) => (
            <span
              key={l.nama}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-label-s backdrop-blur-md ${
                l.nyala ? "border-accent/40 bg-accent/15 text-ink" : "border-white/10 bg-black/30 text-ink-3"
              } ${l.nama === "Satelit" ? "max-sm:hidden" : ""}`}
            >
              <Ikon nama={l.ikon} ukuran={14} />
              {l.nama}
            </span>
          ))}
        </div>
        <div className="absolute top-3 right-3 flex flex-col overflow-hidden rounded-[10px] border border-white/10 bg-black/30 text-ink-2 backdrop-blur-md">
          <span className="grid size-8 place-items-center border-b border-white/10">
            <Ikon nama="plus" ukuran={16} />
          </span>
          <span className="grid size-8 place-items-center">
            <Ikon nama="minus" ukuran={16} />
          </span>
        </div>

        {/* kartu proyek terpilih */}
        <div
          className="kaca-pekat absolute right-3 bottom-3 left-3 flex flex-col gap-3 rounded-[16px] p-4 md:top-[30%] md:right-auto md:bottom-auto md:left-[calc(45%+30px)] md:w-[270px]"
          style={{ animation: "naik 600ms var(--ease-out) 1300ms both" }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-label-s text-ink-3">Proyek A, Tembalang</p>
              <p className="mt-0.5 text-label-m text-ink">Klaster hunian hulu Babon</p>
            </div>
            <p className="tabular-nums text-data-m text-ink">
              67,5<span className="text-data-s text-ink-3">/100</span>
            </p>
          </div>
          <StatusBadge status="indikasi_pelanggaran" className="self-start" />
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-[var(--kaca-garis)] pt-2.5 text-body-s max-md:hidden">
            <dt className="text-ink-2">Jarak ke tepi sungai</dt>
            <dd className="tabular-nums text-data-s">
              <span className="text-[var(--color-status-pelanggaran-fg)]">6,0 m</span>
              <span className="text-ink-3"> / 15 m</span>
            </dd>
            <dt className="text-ink-2">Zona</dt>
            <dd className="tabular-nums text-data-s text-ink-2">RB-1</dd>
          </dl>
        </div>

        {/* legenda */}
        <p className="absolute bottom-3 left-3 hidden items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 text-label-s text-ink-3 backdrop-blur-md md:flex">
          <span className="h-2 w-5 rounded-full bg-[color-mix(in_oklab,var(--color-status-patuh-fg)_35%,transparent)]" aria-hidden />
          Koridor sempadan wajib
        </p>
      </div>
    </SaatTerlihat>
  );
}
