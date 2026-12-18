import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://socia.ink"),
  title: {
    default: "Socia — Alert Platform & Link-in-Bio for Creators",
    template: "%s | Socia",
  },
  description:
    "Socia is a modern alert platform and link-in-bio tool for creators. Share links, launch audience alerts, and keep your community connected from one page.",
  keywords: [
    "alert platform",
    "linkbio",
    "link-in-bio",
    "creator alert platform",
    "link in bio tool",
    "creator links",
    "audience alerts",
  ],
  applicationName: "Socia",
  authors: [{ name: "Socia" }],
  creator: "Socia",
  publisher: "Socia",
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Socia",
    title: "Socia — Alert Platform & Link-in-Bio for Creators",
    description:
      "Share links, launch audience alerts, and keep your community connected with Socia.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Socia — alert platform and link-in-bio for creators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Socia — Alert Platform & Link-in-Bio for Creators",
    description:
      "A modern alert platform and link-in-bio tool built for creators.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
