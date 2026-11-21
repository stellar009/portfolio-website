import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dheeraj Vishwakarma // Unity Game Developer",
  description:
    "Operative profile of Dheeraj Vishwakarma — Unity Game Developer specializing in performance optimization, technical art, and rendering pipelines (URP/HDRP). 3 shipped titles. Unity Junior Programmer certified.",
  keywords: [
    "Unity Developer",
    "Game Developer",
    "Dheeraj Vishwakarma",
    "Performance Optimization",
    "URP",
    "HDRP",
    "Portfolio",
  ],
  authors: [{ name: "Dheeraj Vishwakarma" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Dheeraj Vishwakarma // Unity Game Developer",
    description:
      "Unity Game Developer — performance optimization, technical art, rendering pipelines (URP/HDRP). 3 shipped titles.",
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
        className={`${archivo.variable} ${jetbrainsMono.variable} antialiased bg-ink text-fog`}
      >
        {children}
      </body>
    </html>
  );
}
