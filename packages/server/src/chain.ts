// Tambah event ke rantai hash. seq adalah primary key, jadi dua penulis bersamaan
// tidak bisa membuat cabang: yang kalah mengulang dengan kepala rantai terbaru.
import { buatEvent, type StatusEvent } from "@semaruang/engine";
import type { Ctx } from "./core";

type IsiEvent = Pick<StatusEvent, "entity_type" | "entity_id" | "from_status" | "to_status" | "payload">;

export async function kepalaRantai(ctx: Ctx): Promise<Pick<StatusEvent, "seq" | "hash"> | null> {
  const { data, error } = await ctx.db.from("status_events").select("seq, hash").order("seq", { ascending: false }).limit(1);
  if (error) throw error;
  return data?.[0] ?? null;
}

export async function tambahEvent(ctx: Ctx, isi: IsiEvent): Promise<StatusEvent> {
  for (let coba = 0; coba < 5; coba++) {
    const kepala = await kepalaRantai(ctx);
    const ev = await buatEvent(kepala, { ...isi, ts: (ctx.sekarang?.() ?? new Date()).toISOString() });
    const { error } = await ctx.db.from("status_events").insert(ev);
    if (!error) return ev;
    if (error.code !== "23505") throw error; // selain bentrok unique, lempar
  }
  throw new Error("rantai sibuk, gagal menambah event");
}
