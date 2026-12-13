"use client";

import { motion, type MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { Ikon, type NamaIkon } from "./ikon";
import { PaletPerintah } from "./palet";
import { usePeran } from "./peran";

// Dock navigasi utama di bawah layar. Ikon kaca gelap; gradien warnanya muncul saat
// di-hover atau halaman aktif. Ikon membesar mengikuti kursor; di layar sentuh mengikuti jari
// (sentuh atau geser di dock, lepas di ikon mana pun untuk pindah halaman).

type ItemDock = {
  href: string;
  label: string;
  ikon: NamaIkon;
  /** gradien tile saat aktif/hover */
  warna: string;
  /** sembunyikan di layar sempit (tetap bisa lewat ⌘K) */
  lebarSaja?: boolean;
};

export const HALAMAN: ItemDock[] = [
  { href: "/peta", label: "Peta audit", ikon: "map-pin", warna: "from-[#4cc3b9] to-[#13696f]" },
  { href: "/pra-cek", label: "Pra-cek PBG", ikon: "calc", warna: "from-[#f2b552] to-[#b8700f]" },
  { href: "/simulator", label: "Simulator banjir", ikon: "waves", warna: "from-[#62a8f2] to-[#2459bf]" },
  { href: "/izin-janggal", label: "Izin janggal", ikon: "file-alert", warna: "from-[#f2906a] to-[#bb4328]" },
  { href: "/lacak", label: "Lacak laporan", ikon: "hash", warna: "from-[#ad90f6] to-[#6342c9]", lebarSaja: true },
  { href: "/integritas", label: "Integritas log", ikon: "shield-check", warna: "from-[#69d39a] to-[#1d7f4f]" },
  { href: "/data", label: "Data terbuka", ikon: "download", warna: "from-[#93b8cd] to-[#45667b]", lebarSaja: true },
];

const PORTAL: Omit<ItemDock, "label"> = { href: "/portal", ikon: "pena", warna: "from-[#ea8fc2] to-[#a83f78]" };

const media = (q: string) => ({
  langganan: (cb: () => void) => {
    const m = window.matchMedia(q);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  },
  baca: () => window.matchMedia(q).matches,
});
const LEBAR = media("(min-width: 640px)");
const PAPAN_KETIK = media("(hover: hover) and (pointer: fine)");

function useLebar() {
  return useSyncExternalStore(LEBAR.langganan, LEBAR.baca, () => true);
}

/** perangkat dengan mouse (anggap ada keyboard): tampilkan pintasan ⌘K / Ctrl K */
function usePapanKetik() {
  return useSyncExternalStore(PAPAN_KETIK.langganan, PAPAN_KETIK.baca, () => true);
}

/** null di server: label pintasan baru ditulis setelah tahu Mac atau bukan (tanpa kedip ⌘K → Ctrl K) */
function useMac() {
  return useSyncExternalStore<boolean | null>(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
    () => null,
  );
}

export function Dock() {
  const path = usePathname();
  const { peran } = usePeran();
  const lebar = useLebar();
  const mac = useMac();
  const papanKetik = usePapanKetik();
  const diam = useReducedMotion();
  const mouseX = useMotionValue(Infinity);
  const [palet, setPalet] = useState(false);
  /** href tile di bawah jari (layar sentuh), untuk memunculkan labelnya */
  const [disentuh, setDisentuh] = useState<string | null>(null);
  const awalSentuh = useRef<{ x: number; geser: boolean } | null>(null);
  const lepasTimer = useRef<number>(0);

  const dasar = lebar ? 50 : 42;
  const puncak = diam ? dasar : lebar ? 74 : 60;
  const jangkau = lebar ? 140 : 90;

  const tileDi = (x: number, y: number) =>
    (document.elementFromPoint(x, y)?.closest("[data-tile]") as HTMLElement | null) ?? null;

  const ikutJari = (e: React.PointerEvent) => {
    window.clearTimeout(lepasTimer.current);
    mouseX.set(e.clientX);
    setDisentuh(tileDi(e.clientX, e.clientY)?.dataset.tile ?? null);
  };

  const lepasJari = (e: React.PointerEvent, batal = false) => {
    const awal = awalSentuh.current;
    awalSentuh.current = null;
    // jari digeser lalu dilepas di atas ikon: buka ikon itu (tap biasa ditangani klik bawaan)
    if (!batal && awal?.geser) tileDi(e.clientX, e.clientY)?.click();
    // biarkan ikon sempat "ngepop" sebelum kembali kecil
    lepasTimer.current = window.setTimeout(() => {
      mouseX.set(Infinity);
      setDisentuh(null);
    }, 260);
  };

  const items: ItemDock[] = [...HALAMAN];
  if (peran === "dinas" || peran === "pengembang")
    items.push({ ...PORTAL, label: peran === "dinas" ? "Portal dinas" : "Portal pengembang" });

  const bukaPalet = useCallback(() => setPalet(true), []);

  // ⌘K / Ctrl+K dari mana saja
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalet((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <nav
        aria-label="Utama"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") return;
          awalSentuh.current = { x: e.clientX, geser: false };
          ikutJari(e);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") return mouseX.set(e.clientX);
          const awal = awalSentuh.current;
          if (!awal) return;
          if (Math.abs(e.clientX - awal.x) > 12) awal.geser = true;
          ikutJari(e);
        }}
        onPointerUp={(e) => e.pointerType !== "mouse" && lepasJari(e)}
        onPointerCancel={(e) => e.pointerType !== "mouse" && lepasJari(e, true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && mouseX.set(Infinity)}
        className="dock fixed touch-none select-none [-webkit-touch-callout:none] backdrop-blur-2xl backdrop-saturate-150 bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-[700] flex -translate-x-1/2 items-end gap-1.5 rounded-[22px] px-2 pt-2 pb-2.5 sm:bottom-4 sm:gap-2.5 sm:rounded-[26px] sm:px-3 sm:pt-2.5 sm:pb-3 print:hidden"
      >
        {items
          .filter((i) => lebar || !i.lebarSaja)
          .map((i, n) => (
            <TileDock
              key={i.href}
              item={i}
              aktif={path === i.href || path.startsWith(`${i.href}/`)}
              disentuh={disentuh === i.href}
              tepiKiri={n === 0}
              mouseX={mouseX}
              dasar={dasar}
              puncak={puncak}
              jangkau={jangkau}
            />
          ))}
        <span aria-hidden className="mx-0.5 mb-1.5 w-px self-stretch bg-[var(--kaca-garis)] sm:mx-1" />
        <TileDock
          item={{ href: "#", label: "Cari", ikon: "search", warna: "" }}
          kbd={papanKetik ? (mac === null ? "\u2002" : mac ? "⌘K" : "Ctrl K") : undefined}
          onKlik={bukaPalet}
          disentuh={disentuh === "#"}
          tepiKanan
          mouseX={mouseX}
          dasar={dasar}
          puncak={puncak}
          jangkau={jangkau}
        />
      </nav>
      <PaletPerintah buka={palet} onTutup={() => setPalet(false)} halaman={items} />
    </>
  );
}

function TileDock({
  item,
  aktif = false,
  disentuh = false,
  tepiKiri = false,
  tepiKanan = false,
  kbd,
  onKlik,
  mouseX,
  dasar,
  puncak,
  jangkau,
}: {
  item: ItemDock;
  aktif?: boolean;
  /** jari sedang di atas tile ini (layar sentuh): tampilkan label + warna */
  disentuh?: boolean;
  /** tile paling pinggir: label diratakan ke dalam supaya nggak kepotong layar sempit */
  tepiKiri?: boolean;
  tepiKanan?: boolean;
  kbd?: string;
  onKlik?: () => void;
  mouseX: MotionValue<number>;
  dasar: number;
  puncak: number;
  jangkau: number;
}) {
  const ref = useRef<HTMLElement>(null);

  const jarak = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - r.left - r.width / 2 : Infinity;
  });
  const target = useTransform(jarak, [-jangkau, 0, jangkau], [dasar, puncak, dasar]);
  const ukuran = useSpring(target, { mass: 0.1, stiffness: 180, damping: 13 });
  const ikon = useTransform(ukuran, (u) => Math.round(u * 0.42));
  const huruf = useTransform(ukuran, (u) => u * 0.27);

  const isi = (
    <>
      {/* label melayang di atas tile */}
      <span
        role="presentation"
        className={cn(
          "pointer-events-none absolute bottom-[calc(100%+12px)] rounded-full border border-[var(--kaca-garis)] bg-[var(--kaca-isi-pekat)] px-3 py-1 text-label-s whitespace-nowrap text-ink shadow-[var(--kaca-bayang)] backdrop-blur-xl transition-[opacity,translate] duration-fast ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
          tepiKiri ? "left-0 sm:left-1/2 sm:-translate-x-1/2" : tepiKanan ? "right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2" : "left-1/2 -translate-x-1/2",
          disentuh ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {item.label}
        {kbd && <span className="ml-1.5 text-ink-3">{kbd}</span>}
      </span>

      <motion.span
        style={{ width: ukuran, height: ukuran }}
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-[28%] border transition-[border-color,color,box-shadow] duration-fast ease-out",
          kbd
            ? "border-[var(--kaca-garis)] bg-[color-mix(in_oklab,var(--color-text-primary)_9%,transparent)] text-ink"
            : aktif
              ? "border-white/25 text-white shadow-[0_10px_24px_-10px_rgb(0_0_0/0.7)]"
              : disentuh
                ? "border-white/25 text-white"
                : "border-[var(--kaca-garis)] bg-[color-mix(in_oklab,var(--color-text-primary)_5%,transparent)] text-ink-2 group-hover:border-white/25 group-hover:text-white",
        )}
      >
        {!kbd && (
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 bg-gradient-to-b transition-opacity duration-base ease-out",
              item.warna,
              aktif || disentuh ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
            )}
          />
        )}
        {/* kilau kaca di bagian atas tile */}
        <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/18 to-transparent" />
        {kbd ? (
          <motion.span style={{ fontSize: huruf }} className="relative font-sans font-medium tracking-tight">
            {kbd}
          </motion.span>
        ) : (
          <motion.span style={{ width: ikon, height: ikon }} className="relative flex items-center justify-center [&>svg]:size-full">
            <Ikon nama={item.ikon} ukuran={24} />
          </motion.span>
        )}
      </motion.span>

      <span aria-hidden className={cn("mt-1 size-1 rounded-full bg-ink transition-opacity", aktif ? "opacity-100" : "opacity-0")} />
    </>
  );

  const kelas = "group relative flex flex-col items-center rounded-[14px] outline-offset-4 [-webkit-tap-highlight-color:transparent]";

  if (onKlik)
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type="button"
        onClick={onKlik}
        aria-label={kbd ? `Cari halaman, alamat, atau kode lacak (${kbd})` : "Cari halaman, alamat, atau kode lacak"}
        aria-haspopup="dialog"
        data-tile="#"
        className={kelas}
      >
        {isi}
      </button>
    );

  return (
    <Link
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={item.href}
      aria-label={item.label}
      aria-current={aktif ? "page" : undefined}
      data-tile={item.href}
      className={kelas}
    >
      {isi}
    </Link>
  );
}
