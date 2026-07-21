import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { LanguageProvider } from '@/contexts/LanguageContext';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://my-portofolio-eta-seven.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rocky | IT Support Engineer | Automation & AI-Assisted Development",
  description: "IT professional with hands-on experience managing critical infrastructure in the regulated banking sector. Building automation, internal tools, and production-ready web solutions with AI-assisted workflows.",
  keywords: "IT Support, Automation, AI-Assisted Development, Banking Infrastructure, JavaScript, React, Next.js, Laravel, PHP, Troubleshooting",
  authors: [{ name: "Rocky" }],
  openGraph: {
    title: "Rocky | IT Support Engineer",
    description: "IT professional in banking infrastructure automation and AI-assisted development",
    url: siteUrl,
    siteName: "Rocky Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
