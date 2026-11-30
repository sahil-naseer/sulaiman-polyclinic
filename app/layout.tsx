import type { Metadata, Viewport } from "next";
import { clinic } from "@/data/clinic";
import { AnnouncementStrip, SiteHeader } from "@/components/SiteHeader";
import { QuickActions, SiteFooter } from "@/components/SiteChrome";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { clinicSchema, jsonLd } from "@/lib/structured-data";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: "Arial",
});

const description = `Book super-specialist doctors at ${clinic.name}, ${clinic.address}. Dermatology, Laser Suite, Hair Transplant, Neurosurgery, Plastic Surgery, Urology, Pediatric Surgery, Gynaecology, Orthopaedics & Pharmacy.`;

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: {
    default: `${clinic.name}, Nawabazar Srinagar | Super-Specialists, Laser & Pharmacy`,
    template: `%s | ${clinic.name}, Srinagar`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: clinic.name,
    title: `${clinic.name} — Chemists & Druggists, Nawabazar Srinagar`,
    description,
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col w-full max-w-full overflow-x-clip">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <AnnouncementStrip />
        <SiteHeader />
        <main id="main" className="flex-1 w-full max-w-full min-w-0 pb-20 lg:pb-0 overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
        <QuickActions />
        <RevealOnScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(clinicSchema()) }} />
      </body>
    </html>
  );
}
