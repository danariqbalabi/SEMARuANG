import type { LngLat } from "@semaruang/engine/types";

// Tipe & konstanta peta yang aman diimpor di server (tanpa Leaflet).

export type Lapisan = { zona: boolean; sempadan: boolean; proyek: boolean; kecamatan: boolean };
export type Basemap = "jalan" | "satelit";
export type AksiPeta = { ke: LngLat; zoom?: number; id: number } | null;

export const WARNA_ZONA: Record<string, string> = {
  lindung: "#7fb685",
  resapan: "#6ccbcf",
  rawan_bencana: "#ebc064",
  permukiman: "#9daaae",
  perdagangan_jasa: "#9db0f5",
};
