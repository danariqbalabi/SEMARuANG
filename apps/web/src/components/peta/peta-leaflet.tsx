"use client";

import "leaflet/dist/leaflet.css";
import "./peta.css";

import L from "leaflet";
import { useEffect, useMemo } from "react";
import { GeoJSON, MapContainer, Marker, Polygon, Polyline, TileLayer, useMap, useMapEvents } from "react-leaflet";
import buffer from "@turf/buffer";
import { hitungGS, type LngLat, type Polygon as Poly, type Project, type RiverCollection, type ZoneCollection } from "@semaruang/engine";
import type { KecamatanCollection } from "@/lib/data-peta";
import { htmlPin } from "./pin";
import { WARNA_ZONA, type AksiPeta, type Basemap, type Lapisan } from "./peta-tipe";

// Peta Leaflet. Komponen ini hanya menggambar; semua keputusan (status, skor) dari engine di induk.

const ll = ([lng, lat]: LngLat): [number, number] => [lat, lng];

type Props = {
  tema: "dark" | "light";
  basemap: Basemap;
  lapisan: Lapisan;
  zona: ZoneCollection | null;
  sungai: RiverCollection | null;
  kecamatan: KecamatanCollection | null;
  proyek: Project[];
  proyekPilih: string | null;
  titik: LngLat | null;
  tapak: Poly | null;
  simpulGambar: LngLat[] | null;
  aksi: AksiPeta;
  onKlik: (t: LngLat) => void;
  onPilihProyek: (id: string) => void;
  zoomRef?: React.RefObject<{ masuk: () => void; keluar: () => void } | null>;
};

function labelPin(p: Project) {
  const m = /^proyek-([a-z0-9]+)$/i.exec(p.id);
  return m ? m[1]!.toUpperCase() : p.nama_fiktif.slice(0, 2);
}

function Pengendali({
  aksi,
  onKlik,
  zoomRef,
}: Pick<Props, "aksi" | "onKlik" | "zoomRef">) {
  const map = useMap();
  useMapEvents({ click: (e) => onKlik([e.latlng.lng, e.latlng.lat]) });

  // pane label di atas poligon zona, di bawah pin; tidak menangkap klik
  if (!map.getPane("label")) {
    const pane = map.createPane("label");
    pane.style.zIndex = "450";
    pane.style.pointerEvents = "none";
  }

  useEffect(() => {
    if (!aksi) return;
    const reduksi = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.flyTo(ll(aksi.ke), aksi.zoom ?? Math.max(map.getZoom(), 16), { duration: reduksi ? 0 : 0.9 });
  }, [aksi, map]);

  useEffect(() => {
    if (!zoomRef) return;
    zoomRef.current = { masuk: () => map.zoomIn(), keluar: () => map.zoomOut() };
  }, [map, zoomRef]);

  return null;
}

export default function PetaLeaflet(props: Props) {
  const { tema, basemap, lapisan, zona, sungai, kecamatan, proyek, proyekPilih, titik, tapak, simpulGambar, aksi, onKlik, onPilihProyek, zoomRef } = props;

  // koridor sempadan = buffer garis tengah sebesar offset + GS (d_eff < GS ⇔ d_garis < offset + GS);
  // garis putus-putus = batas pita peringatan 1,5·GS
  const koridor = useMemo(() => {
    if (!sungai) return null;
    const inti: GeoJSON.Feature[] = [];
    const pita: GeoJSON.Feature[] = [];
    for (const f of sungai.features) {
      const gs = f.properties.gs_m ?? hitungGS(f.properties);
      const o = f.properties.offset_m;
      const g = f as unknown as GeoJSON.Feature<GeoJSON.LineString>;
      const a = buffer(g, o + gs, { units: "meters", steps: 6 });
      const b = buffer(g, o + 1.5 * gs, { units: "meters", steps: 6 });
      if (a) inti.push({ ...a, properties: { nama: f.properties.nama_sungai, gs } });
      if (b) pita.push({ ...b, properties: {} });
    }
    return {
      inti: { type: "FeatureCollection", features: inti } as GeoJSON.FeatureCollection,
      pita: { type: "FeatureCollection", features: pita } as GeoJSON.FeatureCollection,
    };
  }, [sungai]);

  // Basemap tanpa API key: Esri Canvas (abu gelap/terang, data asli s.d. zoom 16) + lapisan labelnya,
  // atau citra satelit Esri. (CARTO sekarang minta API key.)
  const esri = (layanan: string) => `https://server.arcgisonline.com/ArcGIS/rest/services/${layanan}/MapServer/tile/{z}/{y}/{x}`;
  const ubin =
    basemap === "satelit"
      ? { url: esri("World_Imagery"), label: null, attr: "Citra © Esri, Maxar, Earthstar Geographics", maks: 19 }
      : {
          url: esri(`Canvas/World_${tema === "dark" ? "Dark" : "Light"}_Gray_Base`),
          label: esri(`Canvas/World_${tema === "dark" ? "Dark" : "Light"}_Gray_Reference`),
          attr: "© Esri, HERE, Garmin, © OpenStreetMap contributors",
          maks: 16,
        };

  const garisAir = tema === "dark" || basemap === "satelit" ? "#6ccbcf" : "#17767c";
  const garisTapak = tema === "dark" || basemap === "satelit" ? "#eef0ea" : "#0f1a1e";

  const ikonTitik = useMemo(() => L.divIcon({ className: "pin-ikon", html: '<span class="titik-cek"></span>', iconSize: [0, 0] }), []);
  const ikonSimpul = useMemo(() => L.divIcon({ className: "pin-ikon", html: '<span class="simpul-tapak"></span>', iconSize: [0, 0] }), []);

  return (
    <MapContainer
      center={[-7.05, 110.45]}
      zoom={13}
      minZoom={11}
      maxZoom={19}
      zoomControl={false}
      attributionControl
      maxBounds={[
        [-7.3, 110.15],
        [-6.8, 110.65],
      ]}
      className={`peta-audit h-full w-full ${simpulGambar ? "mode-gambar" : ""}`}
    >
      <TileLayer key={ubin.url} url={ubin.url} attribution={ubin.attr} maxNativeZoom={ubin.maks} maxZoom={19} />
      <Pengendali aksi={aksi} onKlik={onKlik} zoomRef={zoomRef} />

      {lapisan.kecamatan && kecamatan && (
        <GeoJSON
          key={`kec-${tema}`}
          data={kecamatan as unknown as GeoJSON.FeatureCollection}
          interactive={false}
          style={{ color: tema === "dark" ? "#eef0ea" : "#0f1a1e", weight: 1, opacity: 0.35, dashArray: "4 6", fill: false }}
        />
      )}

      {lapisan.zona && zona && (
        <GeoJSON
          key={`zona-${basemap}`}
          data={zona as unknown as GeoJSON.FeatureCollection}
          interactive={false}
          style={(f) => {
            const w = WARNA_ZONA[(f?.properties as { kategori: string }).kategori] ?? "#9daaae";
            return { color: w, weight: 1, opacity: 0.7, fillColor: w, fillOpacity: basemap === "satelit" ? 0.22 : 0.14 };
          }}
        />
      )}

      {lapisan.sempadan && koridor && sungai && (
        <>
          <GeoJSON
            key={`pita-${tema}`}
            data={koridor.pita}
            interactive={false}
            style={{ color: garisAir, weight: 1, opacity: 0.55, dashArray: "3 5", fill: false }}
          />
          <GeoJSON
            key={`koridor-${tema}`}
            data={koridor.inti}
            interactive={false}
            style={{ stroke: false, fillColor: garisAir, fillOpacity: 0.2 }}
          />
          <GeoJSON
            key={`sungai-${tema}`}
            data={sungai as unknown as GeoJSON.FeatureCollection}
            interactive={false}
            style={{ color: garisAir, weight: 2, opacity: 0.95 }}
          />
        </>
      )}

      {tapak && (
        <Polygon
          positions={tapak.coordinates[0]!.map(ll)}
          interactive={false}
          pathOptions={{ color: garisTapak, weight: 2, fillColor: garisTapak, fillOpacity: 0.18 }}
        />
      )}

      {simpulGambar && simpulGambar.length > 0 && (
        <>
          <Polyline
            positions={[...simpulGambar, ...(simpulGambar.length > 2 ? [simpulGambar[0]!] : [])].map(ll)}
            interactive={false}
            pathOptions={{ color: garisTapak, weight: 2, dashArray: "5 5" }}
          />
          {simpulGambar.map((s, i) => (
            <Marker key={i} position={ll(s)} icon={ikonSimpul} interactive={false} keyboard={false} />
          ))}
        </>
      )}

      {lapisan.proyek &&
        proyek.map((p) => {
          const status = p.status_kasus === "selesai" ? "selesai" : p.status_kepatuhan;
          const aktif = p.id === proyekPilih;
          return (
            <Marker
              key={`${p.id}-${aktif}-${status}`}
              position={ll(p.titik)}
              zIndexOffset={aktif ? 1000 : 0}
              title={p.nama_fiktif}
              icon={L.divIcon({ className: "pin-ikon", html: htmlPin(status, labelPin(p), aktif), iconSize: [0, 0] })}
              eventHandlers={{
                click: (e) => {
                  L.DomEvent.stopPropagation(e);
                  onPilihProyek(p.id);
                },
                keypress: (e) => {
                  const k = (e.originalEvent as KeyboardEvent).key;
                  if (k === "Enter" || k === " ") onPilihProyek(p.id);
                },
              }}
            />
          );
        })}

      {ubin.label && <TileLayer key={ubin.label} url={ubin.label} pane="label" maxNativeZoom={16} maxZoom={19} />}
      {titik && !proyekPilih && <Marker position={ll(titik)} icon={ikonTitik} interactive={false} keyboard={false} />}
    </MapContainer>
  );
}
