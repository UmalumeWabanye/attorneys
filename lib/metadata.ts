import type { Metadata } from "next";

const siteUrl = "https://lex-partners-attorneys.vercel.app";
const siteName = "Lex & Partners Attorneys";
const defaultDescription =
  "Lex & Partners Attorneys is a premium law firm website showcasing trusted legal counsel across corporate, family, litigation, property, and regulatory matters.";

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
    "corporate law",
    "litigation",
    "family law",
    "property law",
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
