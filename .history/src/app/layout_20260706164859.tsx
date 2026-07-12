import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Teamart — Social Commerce Platform",
    template: "%s | Teamart",
  },
  description:
    "Discover products, watch livestreams, and shop from your favorite creators and merchants.",
  keywords: ["social commerce", "live shopping", "creator economy", "affiliate marketing"],
  authors: [{ name: "Teamart" }],
  creator: "Teamart",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Teamart",
    title: "Teamart — Social Commerce Platform",
    description: "Discover products, watch livestreams, and shop from your favorite creators.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teamart — Social Commerce Platform",
    description: "Discover products, watch livestreams, and shop from your favorite creators.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}