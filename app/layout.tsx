import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SentraAI | Smart Retail Security and Features",
  description:
    "Detect watchlist matches, helmets, weapons, and falls. Manage retail security from one central platform with SentraAI.",
  applicationName: "SentraAI",
  openGraph: {
    title: "SentraAI | See every moment",
    description:
      "Discover watchlist and real-time retail security solutions with SentraAI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SentraAI | Smart Retail Security",
    description:
      "Track watchlist matches and retail security events in one place.",
  },
  robots: {
    index: true,
    follow: true,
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
