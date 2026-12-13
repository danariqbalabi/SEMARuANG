"use client";

import { SLA_HARI_KERJA } from "@semaruang/engine";
import {
  LABEL_STATUS_KASUS,
  type Peran,
  type Project,
  type Report,
  type RightOfReply,
  type VerifyReportRequest,
} from "@semaruang/engine/types";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState } from "react";
import { koordinat, waktu } from "@/lib/format";
import { ambil, GalatApi, kirim, usePermintaan } from "@/lib/klien";
import { cn } from "@/lib/utils";
import { AlurKasus, ChipKasus, HitungMundurSLA } from "../app/kasus";
import { Kerangka, Kosong, KotakGalat } from "../app/keadaan";
import { kelasSekunder } from "../app/kontrol";
import { Ikon } from "../ikon";
import { JENIS } from "../lapor/form-lapor";
import type { LaporanLacak } from "../lacak/lacak";
import { usePeran } from "../peran";
import { StatusPin } from "../status";
import { PilButton } from "../ui/liquid-glass-button";

// Portal demo untuk peran Dinas dan Pengembang (role switcher, tanpa login; server memeriksa x-demo-role).
// Setiap aksi di sini menambah satu entri ke rantai log audit.

const kotak = "kaca flex flex-col gap-5 rounded-[22px] p-6";

export function Portal() {
  const { peran, setPeran } = usePeran();

  if (peran !== "dinas" && peran !== "pengembang") {
    return (
      <div className="flex max-w-[640px] flex-col gap-6">
        <p className="text-body-l text-ink-2">
          Portal ini untuk peran <strong className="font-medium text-ink">Dinas</strong> (memverifikasi laporan) dan{" "}
          <strong className="font-medium text-ink">Pengembang</strong> (memberi hak jawab). Di demo tidak perlu login; pilih peran di bawah atau di
          kepala halaman.
        </p>
        <div className="flex flex-wrap gap-2">
          <PilButton type="button" onClick={() => setPeran("dinas")} className="h-11 px-5">
            Masuk sebagai Dinas
          </PilButton>
          <button type="button" onClick={() => setPeran("pengembang")} className={kelasSekunder}>
            Masuk sebagai Pengembang
          </button>
        </div>
      </div>
    );
  }

  return peran === "dinas" ? <PortalDinas /> : <PortalPengembang />;
}

/* ------------------------------------------------------------------ */

function PortalDinas() {
  const proyek = usePermintaan<Project[]>("/api/projects");
  const antre = proyek.data?.filter((p) => ["sinyal_anomali", "verifikasi_dinas"].includes(p.status_kasus)) ?? [];
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <PeriksaLaporan />
        <section aria-labelledby="judul-antre" className="flex flex-col gap-4">
          <h2 id="judul-antre" className="text-h3 text-ink">
            Proyek menunggu dinas
          </h2>
          {proyek.memuat && <Kerangka baris={3} />}
          {proyek.galat && <KotakGalat galat={proyek.galat} ulangi={proyek.ulangi} />}
          {proyek.data && antre.length === 0 && <Kosong judul="Tidak ada proyek di antrean." />}
          <ul className="flex flex-col">
            {antre.map((p) => (
              <li key={p.id} className="border-t border-line py-3.5 first:border-t-0">
                <Link href={`/peta?proyek=${p.id.replace(/^proyek-/, "")}`} className="flex items-center gap-3">
                  <StatusPin status={p.status_kepatuhan} className="shrink-0 scale-90" />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="truncate text-label-m text-ink">{p.nama_fiktif}</span>
                    <span className="text-label-s text-ink-3">{LABEL_STATUS_KASUS[p.status_kasus]}</span>
                  </span>
                  {p.sla_deadline && <HitungMundurSLA tenggat={p.sla_deadline} />}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <FormHakJawab peran="dinas" />
    </div>
  );
}

function PeriksaLaporan() {
  const id = useId();
  const [kode, setKode] = useState("");
  const [laporan, setLaporan] = useState<LaporanLacak | null>(null);
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState<GalatApi | null>(null);

  async function cari(k: string) {
    setMemuat(true);
    setGalat(null);
    try {
      setLaporan(await ambil<LaporanLacak>(`/api/reports/${encodeURIComponent(k)}`));
    } catch (e) {
      setLaporan(null);
      setGalat(e instanceof GalatApi ? e : new GalatApi(0, "galat", "Gagal memuat laporan."));
    } finally {
      setMemuat(false);
    }
  }

  return (
    <section aria-labelledby="judul-periksa" className={kotak}>
      <h2 id="judul-periksa" className="text-h3 text-ink">
        Periksa laporan
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (kode.trim()) cari(kode.trim().toUpperCase());
        }}
        className="flex gap-2"
      >
        <label htmlFor={id} className="sr-only">
          Kode lacak
        </label>
        <input
          id={id}
          value={kode}
          onChange={(e) => setKode(e.target.value)}
          placeholder="Kode lacak, mis. SR-TEMB-2A7K"
          spellCheck={false}
          className="h-11 min-w-0 flex-1 rounded-full border border-line-strong bg-surface px-4 font-mono text-data-m text-ink uppercase outline-none placeholder:font-sans placeholder:text-body-s placeholder:normal-case focus:border-focus"
        />
        <button type="submit" disabled={memuat} className={kelasSekunder}>
          {memuat ? "Mencari…" : "Buka"}
        </button>
      </form>
      {galat && <KotakGalat galat={galat} />}
      {laporan && <AksiDinas laporan={laporan} onBerubah={(r) => setLaporan((l) => (l ? { ...l, ...r } : l))} />}
    </section>
  );
}

const KEPUTUSAN: { nilai: VerifyReportRequest["keputusan"]; label: string; ket: string }[] = [
  { nilai: "klarifikasi", label: "Minta klarifikasi", ket: "pemilik diberi hak jawab" },
  { nilai: "ditindaklanjuti", label: "Tindak lanjuti", ket: "indikasi terverifikasi" },
  { nilai: "selesai", label: "Selesai", ket: "tidak ada pelanggaran" },
];

function AksiDinas({ laporan, onBerubah }: { laporan: LaporanLacak; onBerubah: (r: Report & { sla_deadline?: string | null }) => void }) {
  const idCatatan = useId();
  const [keputusan, setKeputusan] = useState<VerifyReportRequest["keputusan"]>("klarifikasi");
  const [catatan, setCatatan] = useState("");
  const [proses, setProses] = useState(false);
  const [galat, setGalat] = useState<GalatApi | null>(null);
  const [pesan, setPesan] = useState<string | null>(null);

  const bisaAmbil = laporan.status === "terpantau" || laporan.status === "sinyal_anomali";
  const bisaPutus = laporan.status === "verifikasi_dinas" || laporan.status === "klarifikasi";
  const jenis = JENIS.find((j) => j.nilai === laporan.jenis)?.label ?? laporan.jenis;

  async function jalankan(fn: () => Promise<Report>, sukses: string) {
    setProses(true);
    setGalat(null);
    setPesan(null);
    try {
      onBerubah(await fn());
      setPesan(sukses);
    } catch (e) {
      setGalat(e instanceof GalatApi ? e : new GalatApi(0, "galat", "Aksi gagal."));
    } finally {
      setProses(false);
    }
  }

  return (
    <div className="flex flex-col gap-5 border-t border-line pt-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-data-l text-ink">{laporan.kode_lacak}</span>
        <ChipKasus status={laporan.status} />
      </div>
      <AlurKasus status={laporan.status} />
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-body-s">
        <dt className="text-ink-3">Jenis</dt>
        <dd className="text-ink">{jenis}</dd>
        <dt className="text-ink-3">Masuk</dt>
        <dd className="text-ink">{waktu(laporan.created_at)}</dd>
        <dt className="text-ink-3">Titik</dt>
        <dd className="font-mono text-data-s text-ink">{koordinat(laporan.titik)}</dd>
        {laporan.deskripsi && (
          <>
            <dt className="text-ink-3">Keterangan</dt>
            <dd className="text-ink-2">{laporan.deskripsi}</dd>
          </>
        )}
      </dl>
      {laporan.status === "verifikasi_dinas" && laporan.sla_deadline && <HitungMundurSLA tenggat={laporan.sla_deadline} />}

      {bisaAmbil && (
        <PilButton
          type="button"
          disabled={proses}
          onClick={() => jalankan(() => kirim<Report>(`/api/reports/${laporan.id}/claim`, {}, "dinas"), `Verifikasi dimulai. SLA ${SLA_HARI_KERJA} hari kerja berjalan.`)}
          className="h-11 w-fit px-5"
        >
          Mulai verifikasi
        </PilButton>
      )}

      {bisaPutus && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!catatan.trim()) return;
            jalankan(
              () => kirim<Report>(`/api/reports/${laporan.id}/verify`, { keputusan, catatan: catatan.trim() }, "dinas"),
              "Keputusan tercatat di log audit.",
            );
          }}
          className="flex flex-col gap-4"
        >
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-label-s text-ink-2">Keputusan</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {KEPUTUSAN.map((k) => (
                <label
                  key={k.nilai}
                  className={cn(
                    "flex cursor-pointer flex-col rounded-[14px] border px-3.5 py-2.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-focus",
                    keputusan === k.nilai ? "border-transparent bg-inverse text-ink-inverse" : "border-line-strong text-ink hover:border-ink-3",
                  )}
                >
                  <input type="radio" name="keputusan" className="sr-only" checked={keputusan === k.nilai} onChange={() => setKeputusan(k.nilai)} />
                  <span className="text-label-m">{k.label}</span>
                  <span className={cn("text-label-s", keputusan === k.nilai ? "opacity-70" : "text-ink-3")}>{k.ket}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={idCatatan} className="text-label-s text-ink-2">
              Catatan (wajib, tampil publik)
            </label>
            <textarea
              id={idCatatan}
              rows={3}
              maxLength={1000}
              required
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="mis. Sudah dicek lapangan 12 Des; pemilik diminta menunjukkan PBG."
              className="resize-none rounded-md border border-line-strong bg-surface px-3.5 py-3 text-body-m text-ink outline-none placeholder:text-ink-3 focus:border-focus"
            />
          </div>
          <PilButton type="submit" disabled={proses || !catatan.trim()} className="h-11 w-fit px-5">
            Simpan keputusan
          </PilButton>
        </form>
      )}

      {pesan && (
        <p role="status" className="flex items-center gap-2 text-body-s text-[var(--color-status-patuh-fg)]">
          <Ikon nama="check-circle" ukuran={16} />
          {pesan}
        </p>
      )}
      {galat && <KotakGalat galat={galat} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function PortalPengembang() {
  const proyek = usePermintaan<Project[]>("/api/projects");
  const disorot = proyek.data?.filter((p) => p.status_kepatuhan !== "patuh" || p.flags.length > 0) ?? [];
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <FormHakJawab peran="pengembang" />
      <section aria-labelledby="judul-sorot" className="flex flex-col gap-4">
        <h2 id="judul-sorot" className="text-h3 text-ink">
          Proyek dengan indikasi
        </h2>
        <p className="text-body-s text-ink-2">Pemilik proyek bisa mengunggah bukti supaya status dikoreksi secara adil. Dinas tetap yang memutuskan.</p>
        {proyek.memuat && <Kerangka baris={3} />}
        {proyek.galat && <KotakGalat galat={proyek.galat} ulangi={proyek.ulangi} />}
        <ul className="flex flex-col">
          {disorot.map((p) => (
            <li key={p.id} className="flex items-center gap-3 border-t border-line py-3.5 first:border-t-0">
              <StatusPin status={p.status_kepatuhan} className="shrink-0 scale-90" />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-label-m text-ink">{p.nama_fiktif}</span>
                <span className="text-label-s text-ink-3">{LABEL_STATUS_KASUS[p.status_kasus]}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const DOKUMEN: Record<"dinas" | "pengembang", { nilai: RightOfReply["jenis_dokumen"]; label: string }[]> = {
  pengembang: [
    { nilai: "pbg_sah", label: "PBG sah" },
    { nilai: "kajian_drainase", label: "Kajian drainase" },
    { nilai: "revisi", label: "Revisi rencana" },
    { nilai: "lainnya", label: "Lainnya" },
  ],
  dinas: [
    { nilai: "surat_teguran", label: "Surat teguran" },
    { nilai: "pbg_sah", label: "Konfirmasi PBG" },
    { nilai: "lainnya", label: "Lainnya" },
  ],
};

function FormHakJawab({ peran }: { peran: Extract<Peran, "dinas" | "pengembang"> }) {
  const sp = useSearchParams();
  const id = useId();
  const proyek = usePermintaan<Project[]>("/api/projects");
  const [projectId, setProjectId] = useState(sp.get("proyek") ?? "");
  const [jenis, setJenis] = useState<RightOfReply["jenis_dokumen"]>(DOKUMEN[peran][0]!.nilai);
  const [ringkasan, setRingkasan] = useState("");
  const [dokumen, setDokumen] = useState<File | null>(null);
  const [galatDok, setGalatDok] = useState<string | null>(null);
  const [proses, setProses] = useState(false);
  const [galat, setGalat] = useState<GalatApi | null>(null);
  const [terkirim, setTerkirim] = useState<RightOfReply | null>(null);
  const inputDok = useRef<HTMLInputElement>(null);

  const valid = projectId && ringkasan.trim() && !galatDok;

  async function kirimHak(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setProses(true);
    setGalat(null);
    const f = new FormData();
    f.set("project_id", projectId);
    f.set("peran", peran);
    f.set("jenis_dokumen", jenis);
    f.set("ringkasan", ringkasan.trim());
    if (dokumen) f.set("dokumen", dokumen);
    try {
      setTerkirim(await kirim<RightOfReply>("/api/replies", f, peran));
      setRingkasan("");
      setDokumen(null);
    } catch (err) {
      setGalat(err instanceof GalatApi ? err : new GalatApi(0, "galat", "Hak jawab gagal dikirim."));
    } finally {
      setProses(false);
    }
  }

  return (
    <section aria-labelledby={`${id}-judul`} className={kotak}>
      <div className="flex flex-col gap-1">
        <h2 id={`${id}-judul`} className="text-h3 text-ink">
          {peran === "dinas" ? "Unggah tanggapan dinas" : "Ajukan hak jawab"}
        </h2>
        <p className="text-body-s text-ink-2">Masuk ke log audit publik dan status kasus proyek berubah jadi Klarifikasi.</p>
      </div>
      <form onSubmit={kirimHak} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-proyek`} className="text-label-s text-ink-2">
            Proyek
          </label>
          <div className="relative">
            <select
              id={`${id}-proyek`}
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              disabled={!proyek.data}
              className="h-12 w-full appearance-none rounded-md border border-line-strong bg-surface pr-10 pl-3.5 text-body-m text-ink outline-none focus:border-focus disabled:opacity-60"
            >
              <option value="">{proyek.galat ? "Daftar proyek gagal dimuat" : proyek.memuat ? "Memuat…" : "Pilih proyek"}</option>
              {proyek.data?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nama_fiktif}
                </option>
              ))}
            </select>
            <Ikon nama="chevron-down" ukuran={16} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-3" />
          </div>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-label-s text-ink-2">Jenis dokumen</legend>
          <div className="flex flex-wrap gap-2">
            {DOKUMEN[peran].map((d) => (
              <label
                key={d.nilai}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-label-m transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-focus",
                  jenis === d.nilai ? "border-transparent bg-inverse text-ink-inverse" : "border-line-strong text-ink hover:border-ink-3",
                )}
              >
                <input type="radio" name={`${id}-jenis`} className="sr-only" checked={jenis === d.nilai} onChange={() => setJenis(d.nilai)} />
                {d.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-ringkasan`} className="text-label-s text-ink-2">
            Ringkasan (tampil publik)
          </label>
          <textarea
            id={`${id}-ringkasan`}
            rows={4}
            maxLength={2000}
            value={ringkasan}
            onChange={(e) => setRingkasan(e.target.value)}
            placeholder={peran === "pengembang" ? "mis. PBG terbit 2025; KDB terukur termasuk kanopi non-permanen." : "mis. Teguran tertulis pertama dikirim 10 Des."}
            className="resize-none rounded-md border border-line-strong bg-surface px-3.5 py-3 text-body-m text-ink outline-none placeholder:text-ink-3 focus:border-focus"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-label-s text-ink-2">Dokumen (PDF/JPEG/PNG, maks 5 MB, opsional)</span>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => inputDok.current?.click()} className={kelasSekunder}>
              <Ikon nama="upload" ukuran={16} />
              {dokumen ? "Ganti dokumen" : "Pilih dokumen"}
            </button>
            {dokumen && <span className="truncate text-body-s text-ink-2">{dokumen.name}</span>}
          </div>
          <input
            ref={inputDok}
            type="file"
            accept="application/pdf,image/jpeg,image/png"
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => {
              const f = e.target.files?.[0];
              setGalatDok(null);
              if (!f) return;
              if (!["application/pdf", "image/jpeg", "image/png"].includes(f.type)) return setGalatDok("Dokumen harus PDF, JPEG, atau PNG.");
              if (f.size > 5 * 1024 * 1024) return setGalatDok("Ukuran dokumen maksimal 5 MB.");
              setDokumen(f);
            }}
          />
          {galatDok && <p className="text-label-s text-[var(--color-status-pelanggaran-fg)]">{galatDok}</p>}
        </div>

        {galat && <KotakGalat galat={galat} />}
        {terkirim && (
          <p role="status" className="flex items-center gap-2 text-body-s text-[var(--color-status-patuh-fg)]">
            <Ikon nama="check-circle" ukuran={16} />
            Terkirim dan tercatat di log.{" "}
            <Link href={`/peta?proyek=${terkirim.project_id.replace(/^proyek-/, "")}`} className="underline underline-offset-2">
              Lihat di proyek
            </Link>
          </p>
        )}
        <PilButton type="submit" disabled={!valid || proses} className="h-11 w-fit px-5">
          {proses ? "Mengirim…" : "Kirim"}
        </PilButton>
      </form>
    </section>
  );
}
