import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Socia — Your creator space",
  description: "Socia is live. Create, connect, and grow your audience.",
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
