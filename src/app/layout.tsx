import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./globals.css";
import "../styles/cinema.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const origin = "https://carbonmfuel.com";

export const viewport: Viewport = {
  themeColor: "#04110c",
};

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "/carbonm-logo.png", apple: "/carbonm-logo.png" },
  title: {
    default: "CarbonM | Plastic waste, rebuilt as specialty chemicals and SAF",
    template: "%s | CarbonM",
  },
  description:
    "CarbonM turns mixed plastic waste into clean FuelMax and NovaNaph precursor oils with YieldBoost and Magnet, and refines them toward specialty chemicals and sustainable aviation fuel.",
  keywords: [
    "CarbonM",
    "plastic waste to specialty chemicals",
    "sustainable aviation fuel from plastic",
    "circular solvents",
    "FuelMax",
    "NovaNaph",
    "YieldBoost",
    "Magnet",
    "plastic pyrolysis oil purification",
    "circular naphtha",
    "chemical recycling India",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: origin,
    siteName: "CarbonM",
    title: "CarbonM | Plastic waste, rebuilt as specialty chemicals and SAF",
    description: "Clean precursor oils from mixed plastic waste, refined toward specialty chemicals and sustainable aviation fuel.",
    images: [{ url: "/magnet-comparison.webp", width: 1280, height: 882 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CarbonM | Plastic waste to specialty chemicals and SAF",
    description: "Clean precursor oils from mixed plastic waste, refined toward specialty chemicals and SAF.",
    images: ["/magnet-comparison.webp"],
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://carbonmfuel.com/#organization",
  name: "CarbonM FuelMax Technology Private Limited",
  alternateName: "CarbonM",
  url: "https://carbonmfuel.com",
  foundingDate: "2025",
  logo: "https://carbonmfuel.com/carbonm-logo.png",
  description:
    "CarbonM converts mixed plastic waste into clean precursor oils, FuelMax and NovaNaph, with YieldBoost and Magnet, and refines them toward specialty chemicals and sustainable aviation fuel.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "W-54, Rakesh Kapoor Innovation Centre, BITS Pilani, Pilani Campus",
    addressLocality: "Pilani",
    addressRegion: "Rajasthan",
    postalCode: "333031",
    addressCountry: "IN",
  },
  areaServed: "IN",
  knowsAbout: [
    "Plastic pyrolysis oil purification",
    "Circular naphtha",
    "Specialty chemicals",
    "Sustainable aviation fuel",
    "Plastic chemical recycling",
    "Process optimisation",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <SmoothScroll />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
