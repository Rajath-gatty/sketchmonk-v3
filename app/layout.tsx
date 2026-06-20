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
  title: "Sketchmonk | Mission-Critical Product Engineering & AI Automation",
  description:
    "Sketchmonk builds serious technology products for high-stakes operations across defence, cyber security, AI automation, robotics, fintech, healthcare, manufacturing, and retail.",
  openGraph: {
    title: "Sketchmonk | Mission-Critical Product Engineering & AI Automation",
    description:
      "Serious technology products for high-stakes operations across defence, cyber security, AI automation, robotics, and enterprise systems.",
    url: "https://sketchmonk.com",
    siteName: "Sketchmonk",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
