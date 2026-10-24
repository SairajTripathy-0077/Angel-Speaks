import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Angel Speaks",
  description: "Spiritual services and products by Chintoo Mohanty",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen flex flex-col bg-balatro-bg text-balatro-light">
        <div className="noise-overlay"></div>
        {children}
      </body>
    </html>
  );
}
