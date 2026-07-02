import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chai Reader — AI-Powered Book Publishing Pavilion",
  description:
    "Chai Reader is an AI-powered publishing technology pavilion. Browse, read, and chat with your favourite books and authors through an intelligent, interactive library experience.",
  keywords: ["books", "AI reading", "publishing", "e-reader", "author chat", "chai reader"],
  openGraph: {
    title: "Chai Reader — AI-Powered Book Publishing Pavilion",
    description: "Browse, read, and chat with your favourite books and authors.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full`}>
      <body className="h-full antialiased font-sans">{children}</body>
    </html>
  );
}
