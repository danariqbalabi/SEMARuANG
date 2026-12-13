// Latar "Atlas": kanvas + dua cahaya lembut (hijau aksen, biru air) + garis kontur + grain.
// Fixed di belakang konten; nggak bisa diklik.

const pudar = "radial-gradient(120% 90% at 50% 40%, #000 35%, transparent 85%)";

export function LatarAtlas() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-canvas">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 8% -5%, var(--cahaya-1), transparent 70%), radial-gradient(45% 40% at 105% 105%, var(--cahaya-2), transparent 70%)",
        }}
      />
      {/* kontur dipudarkan ke pinggir biar nggak ramai */}
      <div className="absolute inset-0" style={{ maskImage: pudar, WebkitMaskImage: pudar }}>
        <div className="kontur absolute -inset-[4%]" />
      </div>
      <div className="grain absolute inset-0" />
    </div>
  );
}
