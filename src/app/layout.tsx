import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = "https://jeevithas.dev";
const title = "Jeevitha S — Software Engineer";
const description =
  "Software Engineer specializing in backend development, AI applications, and cloud-native systems. Building reliable, scalable software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Jeevitha S",
  },
  description,
  keywords: [
    "Jeevitha S",
    "Software Engineer",
    "Backend Developer",
    "AI Engineer",
    "Java",
    "Python",
    "Node.js",
    "AWS",
    "Machine Learning",
    "NLP",
  ],
  authors: [{ name: "Jeevitha S" }],
  creator: "Jeevitha S",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Jeevitha S",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@jeevithas",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
