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
  title: "Eblinkart - Premium Electronics & Tech Store",
  description: "Shop the latest smartphones, laptops, audio devices, gaming gear, and more. Premium electronics from top brands with fast shipping and excellent customer service.",
  keywords: "electronics, smartphones, laptops, audio devices, gaming, tech store, online shopping, premium brands",
  authors: [{ name: "Eblinkart" }],
  openGraph: {
    title: "Eblinkart - Premium Electronics & Tech Store",
    description: "Shop the latest smartphones, laptops, audio devices, gaming gear, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
