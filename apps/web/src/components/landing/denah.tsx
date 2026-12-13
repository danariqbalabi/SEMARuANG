import { StatusBadge, StatusPin } from "../status";

// Denah ala juru ukur untuk Proyek A (data seed fiktif di PRD):
// sungai + koridor sempadan wajib 15 m, tapak bangunan berjarak efektif 6 m dari tepi.
// Angka di kartu = hasil engine di public/data/seed/projects.json (skor 67,5; KDB 77,8%; batas RB-1 40%).
// Skala gambar: 6 px = 1 m. Satu-satunya animasi otomatis di landing ada di sini.

const W = 560;
const H = 480;
const PX = 6; // px per meter

const SUNGAI = "M176 -20 C 150 110, 196 300, 166 500";
const TEPI = 186; // tepi kanan palung di sekitar y 200–340
const SEMPADAN = TEPI + 15 * PX; // 276
const TAPAK_X = TEPI + 6 * PX; // 222

function anim(nama: string, durasi: number, tunda: number) {
  return { animation: `${nama} ${durasi}ms var(--ease-out) ${tunda}ms both` };
}

export function Denah({ kelasKartu }: { kelasKartu?: string } = {}) {
  return (
    <figure className="relative">
      <div className="relative overflow-hidden rounded-[28px] bg-[var(--color-map-land)] ring-1 ring-[var(--kaca-garis)]">
        {/* garis kontur dari scripts/kontur.mjs */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[color-mix(in_oklab,var(--color-accent-default)_22%,transparent)]"
          style={{
            maskImage: "url(/kontur-tapak.svg)",
            maskSize: "cover",
            WebkitMaskImage: "url(/kontur-tapak.svg)",
            WebkitMaskSize: "cover",
          }}
        />
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="relative block h-auto w-full"
          role="img"
          aria-label="Denah: tapak bangunan Proyek A berjarak efektif 6 meter dari tepi sungai, sedangkan sempadan wajib 15 meter."
        >
          <defs>
            <pattern id="arsir" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="7" stroke="var(--color-status-pelanggaran-fg)" strokeWidth="1.4" opacity=".45" />
            </pattern>
          </defs>

          {/* koridor sempadan */}
          <path
            d={SUNGAI}
            fill="none"
            stroke="var(--color-status-patuh-fg)"
            strokeOpacity=".12"
            strokeWidth={(SEMPADAN - 176) * 2}
            style={anim("muncul-pudar", 700, 150)}
          />
          {/* palung sungai + garis tengah */}
          <path d={SUNGAI} fill="none" stroke="var(--color-map-water)" strokeWidth="26" strokeLinecap="round" />
          <path d={SUNGAI} fill="none" stroke="var(--color-status-patuh-fg)" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" opacity=".7" />
          <text x="132" y="90" transform="rotate(-80 132 90)" className="fill-[var(--color-status-patuh-fg)] text-[15px] italic">
            sungai
          </text>

          {/* batas lahan (putus-putus) */}
          <path d="M208 164 L380 156 L388 334 L214 342 Z" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.2" strokeDasharray="5 5" />
          <text x="300" y="358" className="fill-[var(--color-text-muted)] text-[13px] italic">
            batas lahan
          </text>

          {/* tapak bangunan: masuk ke koridor sempadan */}
          <path d={`M${TAPAK_X} 190 L336 184 L342 296 L228 302 Z`} fill="var(--color-status-pelanggaran-bg)" />
          <path d={`M${TAPAK_X} 190 L336 184 L342 296 L228 302 Z`} fill="url(#arsir)" stroke="var(--color-status-pelanggaran-fg)" strokeWidth="1.6" />

          {/* dimensi jarak efektif 6 m */}
          <g stroke="var(--color-status-pelanggaran-fg)" strokeWidth="1.6" strokeLinecap="round">
            <line x1={TEPI} y1="214" x2={TAPAK_X + 1} y2="214" strokeDasharray="40" style={{ ...anim("gambar-garis", 500, 700), ["--panjang" as string]: "40" }} />
            <line x1={TEPI} y1="206" x2={TEPI} y2="222" />
            <line x1={TAPAK_X + 1} y1="206" x2={TAPAK_X + 1} y2="222" />
          </g>
          <g style={anim("muncul-pudar", 300, 1100)}>
            <rect x={TEPI - 12} y="170" width="58" height="24" rx="12" fill="var(--color-bg-surface)" />
            <text x={(TEPI + TAPAK_X) / 2} y="186.5" textAnchor="middle" className="fill-[var(--color-status-pelanggaran-fg)] tabular-nums text-[13px] font-medium">
              6,0 m
            </text>
          </g>

          {/* dimensi sempadan wajib 15 m */}
          <g stroke="var(--color-status-patuh-fg)" strokeWidth="1.4" strokeLinecap="round" style={anim("muncul-pudar", 500, 450)}>
            <line x1={TEPI} y1="122" x2={SEMPADAN} y2="122" />
            <line x1={TEPI} y1="114" x2={TEPI} y2="130" />
            <line x1={SEMPADAN} y1="114" x2={SEMPADAN} y2="130" />
            <line x1={SEMPADAN} y1="130" x2={SEMPADAN} y2="440" strokeDasharray="3 5" strokeOpacity=".7" />
          </g>
          <text x={(TEPI + SEMPADAN) / 2} y="106" textAnchor="middle" className="fill-[var(--color-status-patuh-fg)] tabular-nums text-[13px]" style={anim("muncul-pudar", 500, 450)}>
            wajib 15 m
          </text>

          {/* skala + arah utara */}
          <g className="fill-[var(--color-text-secondary)] tabular-nums text-[11px]">
            <rect x={W - 104} y="92" width={5 * PX} height="5" fill="var(--color-text-primary)" />
            <rect x={W - 104 + 5 * PX} y="92" width={5 * PX} height="5" fill="none" stroke="var(--color-text-primary)" strokeWidth="1" />
            <text x={W - 104} y="112">0</text>
            <text x={W - 104 + 10 * PX} y="112" textAnchor="end">10 m</text>
          </g>
          <g transform={`translate(${W - 44} 44)`} className="fill-[var(--color-text-primary)]">
            <path d="M0 -18 L7 6 L0 1 L-7 6 Z" />
            <text y="24" textAnchor="middle" className="text-[13px] font-medium">U</text>
          </g>
        </svg>

        {/* pin status di atas tapak */}
        <div className="absolute" style={{ left: `${(284 / W) * 100}%`, top: `${(240 / H) * 100}%`, transform: "translate(-50%,-50%)" }}>
          <StatusPin status="indikasi_pelanggaran" />
        </div>
      </div>

      {/* kartu hasil kaca */}
      <figcaption
        className={`kaca z-10 flex flex-col gap-3 rounded-[20px] p-5 ${
          kelasKartu ?? "relative mx-3 -mt-10 sm:mx-auto sm:max-w-[340px] xl:absolute xl:-bottom-28 xl:-left-12 xl:mx-0 xl:mt-0 xl:w-[330px]"
        }`}
        style={anim("naik", 600, 900)}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-label-s text-ink-3">Proyek A, Tembalang</p>
            <p className="text-[22px] leading-[26px] font-medium tracking-[-0.02em]">Klaster hunian hulu Babon</p>
          </div>
          <p className="tabular-nums text-data-l text-ink">
            67,5<span className="text-data-s text-ink-3">/100</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status="indikasi_pelanggaran" />
          <span className="text-label-s text-ink-3">PBG tidak ditemukan</span>
        </div>
        <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 border-t border-[var(--kaca-garis)] pt-3 text-body-s">
          <dt className="text-ink-2">Jarak ke tepi sungai</dt>
          <dd className="tabular-nums text-data-m">
            <span className="text-[var(--color-status-pelanggaran-fg)]">6,0 m</span>
            <span className="text-ink-3"> / 15 m</span>
          </dd>
          <dt className="text-ink-2">KDB terukur</dt>
          <dd className="tabular-nums text-data-m">
            <span className="text-[var(--color-status-pelanggaran-fg)]">77,8%</span>
            <span className="text-ink-3"> / 40%</span>
          </dd>
        </dl>
        <p className="text-label-s text-ink-3">Data simulasi. Batas KDB memakai nilai contoh.</p>
      </figcaption>
    </figure>
  );
}
