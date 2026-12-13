// Wordmark "Opsi A": huruf u jadi penampang saluran sungai + garis air.
// Ukuran dasar Figma: teks 28 px, glyph u 14 px. Navbar mobile pakai skala 0.86.

type LogoProps = {
  /** tinggi huruf dalam px, default 28 (desktop). Mobile di Figma: 24 */
  ukuran?: number;
  className?: string;
};

export function Logo({ ukuran = 28, className = "" }: LogoProps) {
  const s = ukuran / 28;
  return (
    <span
      className={`inline-flex items-baseline font-serif leading-none text-ink ${className}`}
      style={{ fontSize: ukuran, letterSpacing: 0.4 * s }}
      aria-label="SEMARuANG"
      role="img"
    >
      <span aria-hidden>SEMAR</span>
      <span aria-hidden className="relative inline-block overflow-hidden" style={{ width: 16 * s, height: 14 * s }}>
        <UGlyph className="absolute top-0" style={{ left: 1 * s, width: 14 * s, height: 14 * s }} />
      </span>
      <span aria-hidden>ANG</span>
    </span>
  );
}

export function UGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden focusable="false" {...props}>
      <path
        d="M1.64706 0.411765V7.82353C1.64706 9.24322 2.21103 10.6048 3.2149 11.6086C4.21877 12.6125 5.58031 13.1765 7 13.1765C8.41969 13.1765 9.78123 12.6125 10.7851 11.6086C11.789 10.6048 12.3529 9.24322 12.3529 7.82353V0.411765"
        strokeWidth={1.48235}
        stroke="currentColor"
      />
      <path
        d="M3.5 8.64706C4.36471 7.90588 5.22941 7.90588 6.09412 8.64706C6.95882 9.38823 7.82353 9.38823 8.68824 8.64706C9.55294 7.90588 10.4176 7.90588 11.2824 8.64706"
        strokeWidth={1.07059}
        strokeLinecap="round"
        stroke="var(--color-accent-default)"
      />
    </svg>
  );
}
