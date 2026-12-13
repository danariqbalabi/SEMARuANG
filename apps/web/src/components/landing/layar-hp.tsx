import { Ikon } from "../ikon";

// Isi layar HP di adegan 3D: alur lapor singkat, lalu lembar "laporan tercatat" naik.
// Kode lacak dari seed (reports.json, laporan pertama Proyek A). Ukuran DOM 300 × 633 px.

export function LayarHp() {
  return (
    <div className="relative flex h-[633px] w-[300px] flex-col overflow-hidden rounded-[34px] bg-canvas text-ink">
      {/* bar status */}
      <div className="flex items-center justify-between px-6 pt-4 pb-2 tabular-nums text-[11px] text-ink-2">
        <span>09.41</span>
        <span className="h-[22px] w-[84px] rounded-full bg-black" aria-hidden />
        <span className="flex items-center gap-1">
          <span className="h-2 w-3 rounded-[2px] border border-ink-2" />
        </span>
      </div>

      <div className="flex flex-col gap-4 px-5 pt-3">
        <div className="flex items-center justify-between">
          <p className="text-[22px] leading-7 font-medium tracking-[-0.02em]">Lapor indikasi</p>
          <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-label-s text-ink-2">Tanpa login</span>
        </div>

        {/* foto: wajah & plat dikaburkan sebelum dikirim */}
        <div className="relative h-[170px] overflow-hidden rounded-[18px] bg-[var(--color-map-land)]">
          <div
            aria-hidden
            className="absolute inset-0 bg-[color-mix(in_oklab,var(--color-accent-default)_22%,transparent)]"
            style={{ maskImage: "url(/kontur-tapak.svg)", maskSize: "cover", WebkitMaskImage: "url(/kontur-tapak.svg)", WebkitMaskSize: "cover" }}
          />
          <div className="absolute top-[34%] left-[38%] h-14 w-20 rounded-[6px] border-2 border-[var(--color-status-pelanggaran-fg)] bg-[var(--color-status-pelanggaran-fg)]/15" />
          <div className="absolute right-3 bottom-3 left-3 flex items-center gap-2 rounded-[10px] bg-black/45 px-3 py-2 text-label-s text-ink-2 backdrop-blur-md">
            <Ikon nama="camera" ukuran={14} />
            Wajah dan plat dikaburkan otomatis
          </div>
        </div>

        <div>
          <p className="mb-2 text-label-s text-ink-3">Jenis</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-full border border-accent/50 bg-accent/15 px-3 py-1.5 text-label-s text-ink">Bangunan dekat sungai</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-label-s text-ink-3">Alih fungsi lahan</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-label-s text-ink-3">Lainnya</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-[12px] border border-white/10 bg-white/[0.03] px-3 py-2.5 text-label-s text-ink-2">
          <Ikon nama="map-pin" ukuran={14} className="text-accent" />
          Titik dari GPS, Tembalang
        </div>

        <span className="mt-1 flex h-12 items-center justify-center rounded-full bg-gradient-to-b from-[#a8dbb0] to-[#4b8a58] text-label-m font-semibold text-[#f6fcf4]">
          Kirim laporan
        </span>
      </div>

      {/* lembar sukses */}
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 rounded-t-[28px] border-t border-white/10 bg-[#15232a]/95 px-6 pt-6 pb-9 text-center backdrop-blur-xl"
        style={{ animation: "naik-penuh 650ms var(--ease-out) 2600ms both" }}
      >
        <span
          className="grid size-12 place-items-center rounded-full bg-[var(--color-status-patuh-bg)] text-[var(--color-status-patuh-fg)]"
          style={{ animation: "centang 380ms var(--ease-out) 3100ms both" }}
        >
          <Ikon nama="check" ukuran={24} />
        </span>
        <p className="text-[18px] font-medium">Laporan tercatat</p>
        <p className="text-label-s text-ink-3">Kode lacak</p>
        <p className="rounded-[10px] bg-white/[0.06] px-4 py-2 tabular-nums text-[20px] tracking-[0.06em] text-ink">SR-TEMB-2A7K</p>
        <p className="text-label-s text-ink-3">Simpan kode ini untuk memantau tenggat instansi.</p>
      </div>
    </div>
  );
}
