import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { siteConfig } from "@/lib/constants";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  keywords: [
    "bảo tàng số",
    "làng chài",
    "cesiumjs",
    "tour 360",
    "hiện vật 3d",
    "digital museum",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-[linear-gradient(180deg,#07111d_0%,#040910_50%,#071520_100%)] text-white antialiased"
        suppressHydrationWarning
      >
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(67,146,195,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(204,171,95,0.12),transparent_24%)]" />
          <Navbar />
          <div className="relative z-10 flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
