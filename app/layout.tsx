import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";

import { SiteShell } from "@/components/layout/site-shell";
import { firm } from "@/data/firm";
import { defaultMetadata } from "@/lib/metadata";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const legalJsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: firm.name,
    url: firm.siteUrl,
    description: firm.description,
    areaServed: "South Africa",
    email: firm.primaryEmail,
    telephone: firm.officeHoursPhone,
    foundingDate: String(firm.foundedYear),
    founder: {
      "@type": "Person",
      name: firm.founder,
    },
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "412 Ontdekkers Road, Florida Park",
        addressLocality: "Roodepoort",
        addressRegion: "Gauteng",
        addressCountry: "ZA",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, 1 New Street, Esterville",
        addressLocality: "Paarl",
        addressRegion: "Western Cape",
        addressCountry: "ZA",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Spaces Building, 50 Long Street",
        addressLocality: "Cape Town",
        addressRegion: "Western Cape",
        addressCountry: "ZA",
      },
    ],
    sameAs: [firm.social.facebook, firm.social.linkedin],
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteShell>{children}</SiteShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalJsonLd) }}
        />
      </body>
    </html>
  );
}
