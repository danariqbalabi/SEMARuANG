# Kontrak API — SEMARuANG

Semua tipe ada di `packages/engine/types.ts`. Respons error selalu `ApiError` (`{ error, pesan }`) dengan status HTTP yang sesuai. Frontend memakai mock MSW dengan bentuk yang sama sampai endpoint siap.

| Method | Path | Request | Response | Siap |
| --- | --- | --- | --- | --- |
| GET | `/api/projects` | query `kecamatan?` | `Project[]` | 14 Des |
| GET | `/api/projects/[id]` | — | `ProjectDetail` | 14 Des |
| GET | `/api/permits/flagged` | query `kecamatan?` | `FlaggedPermit[]` | 15 Des |
| GET | `/api/export/[jenis].csv` | `jenis`: `ExportJenis` | CSV (lisensi data terbuka di header komentar) | 15 Des |
| POST | `/api/reports` | multipart: `CreateReportRequest` + `foto?` + `device_id` | `CreateReportResponse` (201), 429 bila > 3/hari/perangkat | 15 Des |
| GET | `/api/reports/[kode]` | — | `Report` + `riwayat` | 15 Des |
| POST | `/api/reports/[id]/claim` | header `x-demo-role: dinas` | `Report` (status `verifikasi_dinas`, SLA mulai) | 16 Des |
| POST | `/api/reports/[id]/verify` | `VerifyReportRequest`, header `x-demo-role: dinas` | `Report` | 16 Des |
| POST | `/api/replies` | multipart: `CreateReplyRequest` + `dokumen?`, header `x-demo-role` | `RightOfReply` (201) | 16 Des |
| GET | `/api/audit/log` | query `from_seq?` | `AuditLogResponse` | 16 Des |
| GET | `/api/audit/checkpoints` | — | `CheckpointsResponse` | 16 Des |
| POST | `/api/audit/checkpoint` | header `authorization: Bearer <CRON_SECRET>` | `Checkpoint` | 16 Des |
| GET | `/api/stats/agencies` (P1) | — | `AgencyStats[]` | 17 Des |

Implementasi handler ada di `packages/server` (tanpa framework). Route Next.js cukup begini:

```ts
// apps/web/app/api/projects/route.ts
import { ctxDefault, daftarProyek } from "@semaruang/server";
export async function GET(req: Request) {
  const kecamatan = new URL(req.url).searchParams.get("kecamatan") ?? undefined;
  const r = await daftarProyek(ctxDefault(), { kecamatan });
  return Response.json(r.body, { status: r.status, headers: r.headers });
}
```

`device_id`: string acak 16–64 karakter yang dibuat browser sekali dan disimpan di `localStorage`; server hanya menyimpan hash bergaram.

Catatan:
- Cek kepatuhan, pra-cek, dan simulator **tidak** lewat API: frontend memanggil fungsi engine langsung di browser.
- `x-demo-role` hanya untuk role switcher demo (tanpa login, aturan keras no. 8). Server tetap memvalidasi input.
- Perubahan status apa pun lewat API wajib menambah satu `StatusEvent` ke rantai hash.

## Route Next.js yang sudah terpasang

Semua route ada di `apps/web/src/app/api/**` dan hanya membungkus handler `packages/server` lewat `apps/web/src/lib/api.ts`. Env server dibaca dari environment (Vercel) atau `apps/web/.env.local` saat lokal.

- `POST /api/reports`: multipart dengan field `titik` (JSON `[lng,lat]`), `jenis`, `deskripsi`, `device_id`, `foto?`.
- `POST /api/replies`: multipart dengan field `project_id`, `peran`, `jenis_dokumen`, `ringkasan`, `dokumen?`, plus header `x-demo-role`.
- `POST /api/reports/[id]/claim` dan `/verify`: segmen `[id]` berisi **id laporan** (uuid), bukan kode lacak. `GET /api/reports/[kode]` memakai kode lacak.
- `GET /api/audit/checkpoint`: dipanggil Vercel Cron (`apps/web/vercel.json`, tiap hari 00.00 UTC) dengan header `Authorization: Bearer $CRON_SECRET`. Tanpa token valid dibalas 401.
