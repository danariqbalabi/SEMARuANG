// Salin public/data (root monorepo) ke apps/web/public/data supaya bisa dimuat browser
// sebagai file statis: /data/zona.geojson, /data/slope/{id}.json, dst.
// Jalan otomatis sebelum dev/build (predev, prebuild). Hasil salinan tidak di-commit.
import { cpSync, existsSync, rmSync } from "node:fs";

const asal = new URL("../../../public/data/", import.meta.url);
const tujuan = new URL("../public/data/", import.meta.url);

if (!existsSync(asal)) {
  console.error("public/data tidak ditemukan di root repo");
  process.exit(1);
}
rmSync(tujuan, { recursive: true, force: true });
// seed tidak ikut: aplikasi selalu ambil data dari API
cpSync(asal, tujuan, { recursive: true, filter: (p) => !p.replaceAll("\\", "/").includes("/data/seed") });
console.log("data statis disalin ke apps/web/public/data");
