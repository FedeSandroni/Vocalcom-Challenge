import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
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
  title: "Word Search Explorer",
  description: "Analyze word search matrices and highlight matches.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-gradient-to-b from-slate-50 via-white to-white antialiased`}
      >
        <main className="mx-auto w-full max-w-6xl p-4 pb-10 sm:p-6 lg:p-10">
          {children}
        </main>
      </body>
    </html>
  );
}
