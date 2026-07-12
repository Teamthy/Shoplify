import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import { Toaster } from "@/components/ui/Toaster";
import Providers from "@/components/layout/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Teamart — Social Commerce Platform",
    template: "%s | Teamart",
  },
  description:
    "Discover, shop, and sell through live streams and short videos. The next-gen social commerce platform.",
  keywords: ["social commerce", "live shopping", "creators", "affiliate"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Teamart",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>
          <Header />
          <main className="min-h-[calc(100dvh-64px)]">{children}</main>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}