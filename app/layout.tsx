import type { Metadata } from "next";
import { Schibsted_Grotesk, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { RfqProvider } from "@/lib/rfq-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const grotesk = Schibsted_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const serifDisplay = Instrument_Serif({
  variable: "--font-serif-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Vitreon Scientific Glassworks — Precision you can verify",
    template: "%s — Vitreon Scientific",
  },
  description:
    "Manufacturer & exporter of Class A borosilicate 3.3 laboratory glassware. ISO 9001:2015 · ISO/IEC 17025 calibration · DIN, ASTM & USP compliant. Batch-verifiable certificates on every volumetric instrument.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${serifDisplay.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RfqProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </RfqProvider>
      </body>
    </html>
  );
}
