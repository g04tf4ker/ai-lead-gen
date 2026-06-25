import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "ProspectAI — Find 100 Qualified Prospects in 60 Seconds",
  description:
    "AI-powered lead generation for small businesses and agencies. Discover verified prospects, enriched contact data, and ready-to-outreach lists in under a minute.",
  openGraph: {
    title: "ProspectAI — Find 100 Qualified Prospects in 60 Seconds",
    description:
      "AI-powered lead generation built for small businesses and agencies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
