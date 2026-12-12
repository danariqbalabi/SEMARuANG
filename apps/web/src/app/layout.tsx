import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import { NavBarDesktop, NavBarMobile, SimBanner, TabBarMobile } from "@/components/navigasi";
import { PeranProvider } from "@/components/peran";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SEMARuANG — audit tata ruang dan PBG Kota Semarang",
  description:
    "Cek indikasi kesesuaian bangunan dengan aturan tata ruang Kota Semarang. Dataset simulasi; status adalah indikasi, bukan putusan hukum.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f1a1e" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5ef" },
  ],
};

// dipasang sebelum paint biar nggak kedip waktu tema terang disimpan
const themeScript = `try{var t=localStorage.getItem("tema");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <PeranProvider>
          <NavBarDesktop />
          <NavBarMobile />
          <SimBanner />
          <div className="pb-[72px] xl:pb-0">{children}</div>
          <TabBarMobile />
        </PeranProvider>
      </body>
    </html>
  );
}
