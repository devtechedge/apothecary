import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";

const serif = Fraunces({ variable: "--font-serif-family", subsets: ["latin"], display: "swap" });
const sans = IBM_Plex_Sans({
  variable: "--font-sans-family",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const mono = IBM_Plex_Mono({
  variable: "--font-mono-family",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "APOTHECARY: holistic healthcare supplements research workbench",
    template: "%s | APOTHECARY",
  },
  description:
    "Independent holistic healthcare supplements research workbench and personal protocol ledger. 134 evidence-graded supplements, deterministic protocol audit, honest sourcing. Educational only, not medical advice. Sells nothing.",
  applicationName: "APOTHECARY",
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    type: "website",
    siteName: "APOTHECARY",
    title: "APOTHECARY: holistic healthcare supplements research workbench",
    description:
      "Research 134 holistic healthcare supplements, grade evidence honestly, build a personal protocol, and audit it. Educational only. Sells nothing.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "APOTHECARY",
    description: "Holistic healthcare supplements research workbench. Educational only, not medical advice.",
  },
  robots: { index: true, follow: true },
};

const themeScript = `(function(){try{var t=localStorage.getItem('apothecary-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only"
          style={{
            position: "absolute",
            left: 8,
            top: 8,
            background: "var(--surface)",
            padding: 8,
            zIndex: 50,
          }}
        >
          Skip to content
        </a>
        <SiteHeader />
        <main
          id="main"
          className="container"
          style={{ flex: 1, paddingTop: 20, paddingBottom: 28, width: "100%" }}
        >
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
