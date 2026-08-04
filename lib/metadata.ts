import type { Metadata } from "next";
import { firm } from "@/data/firm";

const siteUrl = firm.siteUrl;
const siteName = firm.name;
const defaultDescription = firm.description;

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: siteUrl,
    siteName,
    title: siteName,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: defaultDescription,
  },
  keywords: [
    "law firm",
    "legal services",
    "attorneys",
    "WA Opperman Attorneys",
    "South African attorneys",
    "civil litigation",
    "litigation",
    "commercial law",
    "conveyancing",
    "criminal law",
    "labour law",
  ],
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
    },
    twitter: {
      title,
      description,
    },
  };
}
