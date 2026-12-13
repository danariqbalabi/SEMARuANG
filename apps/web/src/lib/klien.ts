"use client";

import type { ApiError, Peran } from "@semaruang/engine/types";
import { useCallback, useEffect, useState } from "react";

// Klien API untuk halaman aplikasi. Selalu ke /api asli (packages/server lewat route Next);
// tidak ada data cadangan di sini. Kalau server belum tersambung, halaman menampilkan galat + coba lagi.

export class GalatApi extends Error {
  constructor(
    public status: number,
    public kode: string,
    pesan: string,
  ) {
    super(pesan);
  }
}

async function bacaGalat(res: Response): Promise<GalatApi> {
  try {
    const j = (await res.json()) as Partial<ApiError>;
    if (j?.pesan) return new GalatApi(res.status, j.error ?? "galat", j.pesan);
  } catch {}
  if (res.status >= 500)
    return new GalatApi(res.status, "server", "Server belum tersambung ke basis data. Coba lagi sebentar lagi.");
  return new GalatApi(res.status, "galat", `Permintaan gagal (kode ${res.status}).`);
}

export async function ambil<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, { cache: "no-store", ...init });
  } catch {
    throw new GalatApi(0, "jaringan", "Tidak bisa menghubungi server. Periksa koneksi lalu coba lagi.");
  }
  if (!res.ok) throw await bacaGalat(res);
  return (await res.json()) as T;
}

/** POST multipart/JSON dengan header peran demo (x-demo-role) bila perlu */
export function kirim<T>(path: string, body: FormData | object, peran?: Peran) {
  const headers: Record<string, string> = {};
  if (peran) headers["x-demo-role"] = peran;
  const isForm = body instanceof FormData;
  if (!isForm) headers["content-type"] = "application/json";
  return ambil<T>(path, { method: "POST", headers, body: isForm ? body : JSON.stringify(body) });
}

export type Permintaan<T> = {
  data: T | undefined;
  galat: GalatApi | undefined;
  memuat: boolean;
  ulangi: () => void;
};

/** GET sederhana. path null = jangan ambil dulu. */
export function usePermintaan<T>(path: string | null): Permintaan<T> {
  const [hasil, setHasil] = useState<{ path: string | null; data?: T; galat?: GalatApi }>({ path: null });
  const [putaran, setPutaran] = useState(0);

  useEffect(() => {
    if (!path) return;
    let batal = false;
    ambil<T>(path)
      .then((data) => !batal && setHasil({ path, data }))
      .catch((e: unknown) => {
        if (batal) return;
        setHasil({ path, galat: e instanceof GalatApi ? e : new GalatApi(0, "galat", "Terjadi galat tak terduga.") });
      });
    return () => {
      batal = true;
    };
  }, [path, putaran]);

  const ulangi = useCallback(() => {
    setHasil({ path: null });
    setPutaran((n) => n + 1);
  }, []);

  const cocok = hasil.path === path && path !== null;
  return {
    data: cocok ? hasil.data : undefined,
    galat: cocok ? hasil.galat : undefined,
    memuat: path !== null && !cocok,
    ulangi,
  };
}
