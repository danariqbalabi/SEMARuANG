import { SLA_HARI_KERJA } from "@semaruang/engine";
import { Ikon } from "../ikon";

// Demo kecil di dalam bingkai baris fitur. Data dari seed (public/data/seed).

const LANGKAH = [
  { nama: "Terpantau", isi: "Laporan masuk, dapat kode lacak." },
  { nama: "Sinyal anomali", isi: "≥ 2 laporan unik dalam 250 m." },
  { nama: "Verifikasi dinas", isi: `Instansi punya ${SLA_HARI_KERJA} hari kerja.` },
  { nama: "Klarifikasi", isi: "Hak jawab dinas atau pengembang." },
  { nama: "Selesai", isi: "Atau ditindaklanjuti." },
];

/** Proyek A sedang di tahap verifikasi dinas, tenggat 17 Des (seed). */
export function DemoLacak() {
  const aktif = 2;
  return (
    <div className="flex h-full flex-col gap-5 rounded-[10px] bg-canvas p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-label-s text-ink-3">Proyek A, Tembalang</p>
          <p className="mt-1 text-h3 text-ink">Verifikasi dinas</p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full whitespace-nowrap bg-[var(--color-status-verifikasi-bg)] px-3 py-1 text-label-s text-[var(--color-status-verifikasi-fg)]">
          <Ikon nama="clock" ukuran={14} />
          Tenggat 17 Des
        </span>
      </div>
      <ol className="flex flex-col">
        {LANGKAH.map((l, i) => {
          const lewat = i < aktif;
          const kini = i === aktif;
          return (
            <li key={l.nama} className="group relative flex gap-4 pb-4 last:pb-0" tabIndex={0}>
              {i < LANGKAH.length - 1 && (
                <span aria-hidden className="absolute top-6 left-[11px] h-[calc(100%-16px)] w-px bg-line-strong">
                  {lewat && (
                    <span
                      className="block size-full origin-top bg-accent"
                      style={{ animation: `tumbuh-y 420ms var(--ease-out) ${400 + i * 380}ms both` }}
                    />
                  )}
                </span>
              )}
              <span
                className={`relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border ${
                  lewat
                    ? "border-accent bg-accent text-on-accent"
                    : kini
                      ? "border-[var(--color-status-verifikasi-fg)] bg-[var(--color-status-verifikasi-bg)] text-[var(--color-status-verifikasi-fg)]"
                      : "border-line-strong bg-surface text-ink-3"
                }`}
              >
                {kini && (
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 animate-[denyut_2.4s_var(--ease-out)_1.4s_infinite] rounded-full bg-[var(--color-status-verifikasi-fg)]"
                  />
                )}
                {lewat ? (
                  <Ikon
                    nama="check"
                    ukuran={14}
                    style={{ animation: `centang 320ms var(--ease-out) ${200 + i * 380}ms both` }}
                  />
                ) : (
                  <span className="tabular-nums text-[11px]">{i + 1}</span>
                )}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className={`text-label-m ${kini ? "text-ink" : lewat ? "text-ink-2" : "text-ink-3"}`}>{l.nama}</span>
                {/* detail cuma muncul saat hover/fokus, biar nggak numpuk */}
                <span className="grid grid-rows-[0fr] text-body-s text-ink-3 opacity-0 transition-[grid-template-rows,opacity] duration-base ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
                  <span className="overflow-hidden">{l.isi}</span>
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Lima entri terakhir rantai hash di seed (seq 19–23). */
const ENTRI = [
  { seq: 19, ke: "terpantau", hash: "1b7efa5a36" },
  { seq: 20, ke: "sinyal_anomali", hash: "5a6742fe0c" },
  { seq: 21, ke: "sinyal_anomali", hash: "306f2f89fd" },
  { seq: 22, ke: "verifikasi_dinas", hash: "bbe91903fa" },
  { seq: 23, ke: "verifikasi_dinas", hash: "ac4b39be28" },
];

// tiap entri "dicek" berurutan: hash dihitung ulang lalu dicocokkan ke entri sebelumnya
const CEK_MULAI = 900;
const CEK_JEDA = 260;

export function DemoLog() {
  return (
    <div className="flex h-full flex-col gap-4 rounded-[10px] bg-canvas p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-h3 whitespace-nowrap text-ink">Integritas log</p>
        <span
          style={{ animation: `naik 400ms var(--ease-out) ${CEK_MULAI + ENTRI.length * CEK_JEDA}ms both` }}
          className="flex shrink-0 items-center gap-1.5 rounded-full whitespace-nowrap bg-[var(--color-status-patuh-bg)] px-3 py-1 text-label-s text-[var(--color-status-patuh-fg)]">
          <Ikon nama="shield-check" ukuran={14} />
          Rantai utuh
        </span>
      </div>
      <ol className="relative flex flex-col divide-y divide-line tabular-nums text-data-s">
        {/* sapuan verifikasi: turun sekali melewati tiap entri */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1/5 bg-[linear-gradient(180deg,transparent,rgb(108_203_207/0.12),transparent)]"
          style={{ animation: `sapu ${ENTRI.length * CEK_JEDA + 300}ms linear ${CEK_MULAI - 150}ms both` }}
        />
        {ENTRI.map((e, i) => (
          <li
            key={e.seq}
            className="flex items-center gap-3 py-2.5"
            style={{ animation: `muncul-pudar 240ms var(--ease-out) ${300 + i * 90}ms both` }}
          >
            <Ikon
              nama="check"
              ukuran={16}
              className="shrink-0 text-[var(--color-status-patuh-fg)]"
              style={{ animation: `centang 280ms var(--ease-out) ${CEK_MULAI + i * CEK_JEDA}ms both` }}
            />
            <span className="w-7 text-ink-3">#{e.seq}</span>
            <span className="min-w-0 flex-1 truncate text-ink-2">{e.ke}</span>
            <span className="text-ink-3">{e.hash}…</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
