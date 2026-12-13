import type { JenisDugaan } from "@semaruang/engine";
import { ctxDefault, kirimLaporan } from "@semaruang/server";
import { bacaBerkas, kirim, teks } from "@/lib/api";

export const dynamic = "force-dynamic";

// multipart: titik ("[lng,lat]" JSON), jenis, deskripsi, device_id, foto?
export async function POST(req: Request) {
  let f: FormData;
  try {
    f = await req.formData();
  } catch {
    return Response.json({ error: "input_tidak_valid", pesan: "Gunakan multipart/form-data." }, { status: 400 });
  }
  let titik: unknown = null;
  try {
    titik = JSON.parse(teks(f, "titik"));
  } catch {}
  return kirim(
    await kirimLaporan(ctxDefault(), {
      titik: titik as [number, number],
      jenis: teks(f, "jenis") as JenisDugaan,
      deskripsi: teks(f, "deskripsi"),
      device_id: teks(f, "device_id"),
      foto: await bacaBerkas(f.get("foto")),
    }),
  );
}
