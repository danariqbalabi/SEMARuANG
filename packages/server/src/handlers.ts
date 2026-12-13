// Handler API, tidak bergantung framework. Route Next.js cukup memanggil fungsi ini
// dan meneruskan { status, body, headers }. Kontrak lihat docs/API.md.
import {
  BATAS_LAPORAN_HARIAN,
  LABEL_FLAG,
  LABEL_STATUS_KASUS,
  LABEL_STATUS_KEPATUHAN,
  buatKodeLacak,
  sinyalAnomali,
  tenggatSLA,
  type AgencyStats,
  type AuditLogResponse,
  type CheckpointsResponse,
  type CreateReplyRequest,
  type CreateReportRequest,
  type CreateReportResponse,
  type ExportJenis,
  type FlaggedPermit,
  type JenisDugaan,
  type LngLat,
  type Permit,
  type Project,
  type ProjectDetail,
  type Report,
  type RightOfReply,
  type StatusKasus,
  type VerifyReportRequest,
} from "@semaruang/engine";
import { tambahEvent } from "./chain";
import { gagal, jalankan, ok, pastikan, sekarang, type Ctx, type Hasil } from "./core";
import { csv } from "./csv";
import { BATAS_UKURAN_FOTO, hapusExifJpeg, hashPerangkat, jenisDokumenValid, jenisFotoValid } from "./media";

const KOLOM_PROJECT =
  "id, nama_fiktif, kecamatan, titik, tapak, luas_lahan_m2, pbg_id, status_kepatuhan, status_kasus, flags, skor, lereng_persen, sla_deadline";
const KOLOM_REPORT = "id, kode_lacak, titik, jenis, deskripsi, foto_url, status, project_id, created_at";

const JENIS_DUGAAN: JenisDugaan[] = ["bangunan_dekat_sungai", "tanpa_izin", "alih_fungsi_lahan", "pungutan_tidak_resmi", "lainnya"];
const BBOX_SEMARANG = { minLng: 110.2, maxLng: 110.6, minLat: -7.2, maxLat: -6.9 };

export interface Berkas {
  bytes: Uint8Array;
  tipe: string;
  nama: string;
}

function titikValid(t: unknown): t is LngLat {
  return (
    Array.isArray(t) &&
    t.length === 2 &&
    t.every((x) => typeof x === "number" && Number.isFinite(x)) &&
    t[0] >= BBOX_SEMARANG.minLng &&
    t[0] <= BBOX_SEMARANG.maxLng &&
    t[1] >= BBOX_SEMARANG.minLat &&
    t[1] <= BBOX_SEMARANG.maxLat
  );
}

// --- Proyek ----------------------------------------------------------------

export function daftarProyek(ctx: Ctx, q: { kecamatan?: string }) {
  return jalankan(async (): Promise<Hasil<Project[]>> => {
    let query = ctx.db.from("projects").select(KOLOM_PROJECT).order("skor", { ascending: false });
    if (q.kecamatan) query = query.eq("kecamatan", q.kecamatan);
    const { data, error } = await query;
    if (error) throw error;
    return ok(data as Project[]);
  });
}

export function detailProyek(ctx: Ctx, id: string) {
  return jalankan(async (): Promise<Hasil<ProjectDetail>> => {
    const { data: p, error } = await ctx.db.from("projects").select(KOLOM_PROJECT).eq("id", id).maybeSingle();
    if (error) throw error;
    if (!p) return gagal(404, "tidak_ditemukan", "Proyek tidak ditemukan.");
    const proyek = p as Project;
    const [pbg, riwayat, hak] = await Promise.all([
      proyek.pbg_id ? ctx.db.from("pbg_registry").select("*").eq("id", proyek.pbg_id).maybeSingle() : Promise.resolve({ data: null, error: null }),
      ctx.db.from("status_events").select("*").eq("entity_type", "project").eq("entity_id", id).order("seq"),
      ctx.db.from("right_of_reply").select("*").eq("project_id", id).order("created_at"),
    ]);
    for (const r of [pbg, riwayat, hak]) if (r.error) throw r.error;
    return ok({ ...proyek, pbg: (pbg.data as Permit) ?? null, riwayat: riwayat.data ?? [], hak_jawab: (hak.data as RightOfReply[]) ?? [] });
  });
}

export function izinJanggal(ctx: Ctx, q: { kecamatan?: string }) {
  return jalankan(async (): Promise<Hasil<FlaggedPermit[]>> => {
    let query = ctx.db
      .from("projects")
      .select(`${KOLOM_PROJECT}, alasan, pbg:pbg_registry(*)`)
      .not("pbg_id", "is", null)
      .neq("flags", "{}");
    if (q.kecamatan) query = query.eq("kecamatan", q.kecamatan);
    const { data, error } = await query;
    if (error) throw error;
    const hasil = (data ?? []).map((row) => {
      const { alasan, pbg, ...project } = row as unknown as Project & { alasan: string[]; pbg: Permit };
      return { project, pbg, flags: project.flags, alasan };
    });
    return ok(hasil);
  });
}

// --- Ekspor open data --------------------------------------------------------

const LISENSI = "# Lisensi: CC BY 4.0. Sumber: SEMARuANG (dataset simulasi, nama dan lokasi rekaan). Status adalah indikasi, bukan putusan hukum.";

export function ekspor(ctx: Ctx, jenis: string) {
  return jalankan(async (): Promise<Hasil<string>> => {
    const valid: ExportJenis[] = ["proyek", "laporan", "izin-janggal"];
    if (!valid.includes(jenis as ExportJenis)) return gagal(404, "tidak_ditemukan", "Jenis ekspor tidak dikenal.");
    let baris: Record<string, unknown>[] = [];
    if (jenis === "proyek" || jenis === "izin-janggal") {
      let q = ctx.db.from("projects").select("id, nama_fiktif, kecamatan, titik, status_kepatuhan, status_kasus, flags, alasan, skor, pbg_id");
      if (jenis === "izin-janggal") q = q.not("pbg_id", "is", null).neq("flags", "{}");
      const { data, error } = await q.order("id");
      if (error) throw error;
      baris = (data ?? []).map((p) => ({
        id: p.id,
        nama_fiktif: p.nama_fiktif,
        kecamatan: p.kecamatan,
        lng: (p.titik as LngLat)[0],
        lat: (p.titik as LngLat)[1],
        status: LABEL_STATUS_KEPATUHAN[p.status_kepatuhan as keyof typeof LABEL_STATUS_KEPATUHAN],
        status_kasus: LABEL_STATUS_KASUS[p.status_kasus as StatusKasus],
        flags: (p.flags as (keyof typeof LABEL_FLAG)[]).map((f) => LABEL_FLAG[f]).join("; "),
        alasan: (p.alasan as string[]).join(" | "),
        skor: p.skor,
        pbg_id: p.pbg_id ?? "",
      }));
    } else {
      const { data, error } = await ctx.db.from("reports_public").select("kode_lacak, titik, jenis, status, created_at").order("created_at");
      if (error) throw error;
      baris = (data ?? []).map((r) => ({
        kode_lacak: r.kode_lacak,
        lng: (r.titik as LngLat)[0],
        lat: (r.titik as LngLat)[1],
        jenis: r.jenis,
        status: LABEL_STATUS_KASUS[r.status as StatusKasus],
        dibuat: r.created_at,
      }));
    }
    return ok(`${LISENSI}\n${csv(baris)}`, 200, {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="semaruang-${jenis}.csv"`,
    });
  });
}

// --- Laporan -----------------------------------------------------------------

export function kirimLaporan(ctx: Ctx, input: CreateReportRequest & { device_id: string; foto?: Berkas }) {
  return jalankan(async (): Promise<Hasil<CreateReportResponse>> => {
    pastikan(titikValid(input.titik), "Titik harus berada di wilayah Kota Semarang.");
    pastikan(JENIS_DUGAAN.includes(input.jenis), "Jenis dugaan tidak dikenal.");
    pastikan(typeof input.deskripsi === "string" && input.deskripsi.length <= 1000, "Deskripsi maksimal 1000 karakter.");
    pastikan(typeof input.device_id === "string" && input.device_id.length >= 16 && input.device_id.length <= 64, "Perangkat tidak dikenali.");
    if (input.foto) {
      pastikan(jenisFotoValid(input.foto.tipe), "Foto harus JPEG, PNG, atau WebP.");
      pastikan(input.foto.bytes.length <= BATAS_UKURAN_FOTO, "Ukuran foto maksimal 3 MB.");
    }

    const now = sekarang(ctx);
    const device_hash = await hashPerangkat(input.device_id, ctx.env.DEVICE_SALT);
    const sehariLalu = new Date(now.getTime() - 24 * 3600 * 1000).toISOString();
    const { count, error: eHit } = await ctx.db
      .from("reports")
      .select("id", { count: "exact", head: true })
      .eq("device_hash", device_hash)
      .gte("created_at", sehariLalu);
    if (eHit) throw eHit;
    if ((count ?? 0) >= BATAS_LAPORAN_HARIAN) {
      return gagal(429, "batas_harian", `Batas ${BATAS_LAPORAN_HARIAN} laporan per perangkat per hari sudah tercapai.`);
    }

    let foto_url: string | null = null;
    if (input.foto) {
      const bersih = hapusExifJpeg(input.foto.bytes);
      const ext = input.foto.tipe.split("/")[1];
      const path = `${now.toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
      const { error } = await ctx.db.storage.from("bukti").upload(path, bersih, { contentType: input.foto.tipe });
      if (error) throw error;
      foto_url = ctx.db.storage.from("bukti").getPublicUrl(path).data.publicUrl;
    }

    // Klaster: ≥ 2 perangkat unik dalam 250 m (termasuk laporan ini) → Sinyal Anomali
    const { data: sekitar, error: eSek } = await ctx.db.from("reports").select("titik, device_hash").gte("created_at", new Date(now.getTime() - 30 * 86400000).toISOString());
    if (eSek) throw eSek;
    const anomali = sinyalAnomali(input.titik, [...(sekitar ?? []), { titik: input.titik, device_hash }] as { titik: LngLat; device_hash: string }[]);
    const status: StatusKasus = anomali ? "sinyal_anomali" : "terpantau";

    let kode_lacak = "";
    let id = "";
    for (let coba = 0; coba < 3 && !id; coba++) {
      kode_lacak = buatKodeLacak();
      const { data, error } = await ctx.db
        .from("reports")
        .insert({ kode_lacak, titik: input.titik, jenis: input.jenis, deskripsi: input.deskripsi, foto_url, status, device_hash })
        .select("id")
        .single();
      if (!error) id = data.id;
      else if (error.code !== "23505") throw error;
    }
    pastikan(id, "Gagal membuat kode lacak, coba lagi.");
    await tambahEvent(ctx, { entity_type: "report", entity_id: id, from_status: null, to_status: status, payload: { jenis: input.jenis, aksi: "laporan_masuk" } });
    return ok({ kode_lacak, status }, 201);
  });
}

export function lacakLaporan(ctx: Ctx, kode: string) {
  return jalankan(async (): Promise<Hasil<Report & { riwayat: unknown[] }>> => {
    const { data, error } = await ctx.db.from("reports_public").select(`${KOLOM_REPORT}, sla_deadline`).eq("kode_lacak", kode.toUpperCase()).maybeSingle();
    if (error) throw error;
    if (!data) return gagal(404, "tidak_ditemukan", "Kode lacak tidak ditemukan.");
    const { data: riwayat, error: e2 } = await ctx.db.from("status_events").select("seq, from_status, to_status, payload, ts").eq("entity_type", "report").eq("entity_id", data.id).order("seq");
    if (e2) throw e2;
    return ok({ ...(data as Report), riwayat: riwayat ?? [] });
  });
}

/** Dinas mengambil laporan untuk diverifikasi: SLA 5 hari kerja mulai berjalan */
export function mulaiVerifikasi(ctx: Ctx, id: string, peran: string | null) {
  return jalankan(async (): Promise<Hasil<Report>> => {
    if (peran !== "dinas") return gagal(403, "peran_salah", "Hanya peran Dinas yang bisa memverifikasi.");
    const { data: r, error } = await ctx.db.from("reports").select("status").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!r) return gagal(404, "tidak_ditemukan", "Laporan tidak ditemukan.");
    if (!["terpantau", "sinyal_anomali"].includes(r.status)) return gagal(409, "status_tidak_sesuai", "Laporan sudah dalam proses verifikasi.");
    const sla = tenggatSLA(sekarang(ctx)).toISOString();
    const { data, error: e2 } = await ctx.db.from("reports").update({ status: "verifikasi_dinas", sla_deadline: sla }).eq("id", id).select(KOLOM_REPORT).single();
    if (e2) throw e2;
    await tambahEvent(ctx, { entity_type: "report", entity_id: id, from_status: r.status, to_status: "verifikasi_dinas", payload: { aksi: "mulai_verifikasi", sla_deadline: sla } });
    return ok(data as Report);
  });
}

export function verifikasiLaporan(ctx: Ctx, id: string, peran: string | null, input: VerifyReportRequest) {
  return jalankan(async (): Promise<Hasil<Report>> => {
    if (peran !== "dinas") return gagal(403, "peran_salah", "Hanya peran Dinas yang bisa memverifikasi.");
    pastikan(["klarifikasi", "selesai", "ditindaklanjuti"].includes(input.keputusan), "Keputusan tidak dikenal.");
    pastikan(typeof input.catatan === "string" && input.catatan.trim().length > 0 && input.catatan.length <= 1000, "Catatan wajib diisi (maks 1000 karakter).");
    const { data: r, error } = await ctx.db.from("reports").select("status, responded_at").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!r) return gagal(404, "tidak_ditemukan", "Laporan tidak ditemukan.");
    if (["selesai", "ditindaklanjuti"].includes(r.status)) return gagal(409, "sudah_final", "Laporan sudah selesai.");
    const patch: Record<string, unknown> = { status: input.keputusan };
    if (!r.responded_at) patch.responded_at = sekarang(ctx).toISOString();
    const { data, error: e2 } = await ctx.db.from("reports").update(patch).eq("id", id).select(KOLOM_REPORT).single();
    if (e2) throw e2;
    await tambahEvent(ctx, { entity_type: "report", entity_id: id, from_status: r.status, to_status: input.keputusan, payload: { aksi: "verifikasi_dinas", catatan: input.catatan } });
    return ok(data as Report);
  });
}

// --- Hak jawab ---------------------------------------------------------------

export function kirimHakJawab(ctx: Ctx, peran: string | null, input: CreateReplyRequest & { dokumen?: Berkas }) {
  return jalankan(async (): Promise<Hasil<RightOfReply>> => {
    if (peran !== "dinas" && peran !== "pengembang") return gagal(403, "peran_salah", "Hak jawab hanya untuk peran Dinas atau Pengembang.");
    pastikan(input.peran === peran, "Peran tidak cocok.");
    pastikan(["pbg_sah", "kajian_drainase", "surat_teguran", "revisi", "lainnya"].includes(input.jenis_dokumen), "Jenis dokumen tidak dikenal.");
    pastikan(typeof input.ringkasan === "string" && input.ringkasan.trim().length > 0 && input.ringkasan.length <= 2000, "Ringkasan wajib diisi (maks 2000 karakter).");
    if (input.dokumen) {
      pastikan(jenisDokumenValid(input.dokumen.tipe), "Dokumen harus PDF, JPEG, atau PNG.");
      pastikan(input.dokumen.bytes.length <= 5 * 1024 * 1024, "Ukuran dokumen maksimal 5 MB.");
    }
    const { data: p, error } = await ctx.db.from("projects").select("status_kasus").eq("id", input.project_id).maybeSingle();
    if (error) throw error;
    if (!p) return gagal(404, "tidak_ditemukan", "Proyek tidak ditemukan.");

    let dokumen_url: string | null = null;
    if (input.dokumen) {
      const bytes = input.dokumen.tipe === "image/jpeg" ? hapusExifJpeg(input.dokumen.bytes) : input.dokumen.bytes;
      const path = `${input.project_id}/${crypto.randomUUID()}.${input.dokumen.tipe.split("/")[1]}`;
      const { error: eUp } = await ctx.db.storage.from("dokumen").upload(path, bytes, { contentType: input.dokumen.tipe });
      if (eUp) throw eUp;
      dokumen_url = ctx.db.storage.from("dokumen").getPublicUrl(path).data.publicUrl;
    }
    const { data, error: e2 } = await ctx.db
      .from("right_of_reply")
      .insert({ project_id: input.project_id, peran, jenis_dokumen: input.jenis_dokumen, ringkasan: input.ringkasan, dokumen_url })
      .select("*")
      .single();
    if (e2) throw e2;

    const ke: StatusKasus = "klarifikasi";
    if (p.status_kasus !== ke) await ctx.db.from("projects").update({ status_kasus: ke }).eq("id", input.project_id);
    await tambahEvent(ctx, {
      entity_type: "project",
      entity_id: input.project_id,
      from_status: p.status_kasus,
      to_status: ke,
      payload: { aksi: "hak_jawab", peran, jenis_dokumen: input.jenis_dokumen, reply_id: data.id },
    });
    return ok(data as RightOfReply, 201);
  });
}

// --- Audit -------------------------------------------------------------------

export function logAudit(ctx: Ctx, q: { from_seq?: number }) {
  return jalankan(async (): Promise<Hasil<AuditLogResponse>> => {
    const { data, error } = await ctx.db.from("status_events").select("*").gte("seq", q.from_seq ?? 1).order("seq").limit(5000);
    if (error) throw error;
    return ok({ events: data ?? [] });
  });
}

export function daftarCheckpoint(ctx: Ctx, pubkey: string) {
  return jalankan(async (): Promise<Hasil<CheckpointsResponse>> => {
    const { data, error } = await ctx.db.from("checkpoints").select("*").order("seq");
    if (error) throw error;
    return ok({ checkpoints: data ?? [], pubkey });
  });
}

// --- Statistik instansi (P1) ---------------------------------------------------

export function statistikInstansi(ctx: Ctx) {
  return jalankan(async (): Promise<Hasil<AgencyStats[]>> => {
    const [lap, hak] = await Promise.all([
      ctx.db.from("reports").select("instansi, created_at, responded_at, sla_deadline, status"),
      ctx.db.from("right_of_reply").select("id", { count: "exact", head: true }),
    ]);
    if (lap.error) throw lap.error;
    if (hak.error) throw hak.error;
    const per = new Map<string, NonNullable<typeof lap.data>>();
    for (const r of lap.data ?? []) per.set(r.instansi, [...(per.get(r.instansi) ?? []), r]);
    const hasil: AgencyStats[] = [...per.entries()].map(([instansi, rs]) => {
      const dijawab = rs.filter((r) => r.responded_at);
      const tepat = dijawab.filter((r) => !r.sla_deadline || r.responded_at! <= r.sla_deadline);
      const rataJam = dijawab.length
        ? dijawab.reduce((a, r) => a + (new Date(r.responded_at!).getTime() - new Date(r.created_at).getTime()), 0) / dijawab.length / 3600000
        : 0;
      const minggu = new Map<string, { laporan: number; selesai: number }>();
      for (const r of rs) {
        const d = new Date(r.created_at);
        d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
        const k = d.toISOString().slice(0, 10);
        const m = minggu.get(k) ?? { laporan: 0, selesai: 0 };
        m.laporan++;
        if (["selesai", "ditindaklanjuti"].includes(r.status)) m.selesai++;
        minggu.set(k, m);
      }
      return {
        instansi,
        jumlah_laporan: rs.length,
        persen_tepat_sla: dijawab.length ? Math.round((tepat.length / dijawab.length) * 100) : 0,
        rata_waktu_tanggap_jam: Math.round(rataJam * 10) / 10,
        jumlah_hak_jawab: hak.count ?? 0,
        tren_mingguan: [...minggu.entries()].sort().map(([minggu, v]) => ({ minggu, ...v })),
      };
    });
    return ok(hasil);
  });
}
