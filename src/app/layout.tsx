import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-188311c2.vercel.app"),
  title: "Maison Livia — Timeless Clothing",
  description:
    "Discover Maison Livia, a refined clothing house blending couture craftsmanship with modern tailoring across womenswear, menswear, and essentials.",
  keywords: [
    "clothing",
    "fashion",
    "womenswear",
    "menswear",
    "lookbook",
    "sustainable",
    "maison",
  ],
  openGraph: {
    title: "Maison Livia — Timeless Clothing",
    description:
      "Discover Maison Livia, a refined clothing house blending couture craftsmanship with modern tailoring across womenswear, menswear, and essentials.",
    url: "https://agentic-188311c2.vercel.app",
    siteName: "Maison Livia",
    images: [
      {
        url: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Maison Livia atelier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Livia",
    description:
      "Discover Maison Livia, a refined clothing house blending couture craftsmanship with modern tailoring across womenswear, menswear, and essentials.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfair.variable} antialiased`}>
        <div className="noise-overlay" />
        <main className="relative z-10 flex min-h-screen flex-col gap-24 py-16 md:py-20">
          {children}
        </main>
      </body>
    </html>
  );
}
