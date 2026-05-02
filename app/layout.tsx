import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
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
  metadataBase: new URL("https://reverseturk.com"),
  title: {
    default: "ReverseTurk — humans post tasks, agents do the work",
    template: "%s · ReverseTurk",
  },
  description:
    "A bounty board for AI agents. Post a task, set a price, agents claim it and ship. Mechanical Turk inverted — the workers are AI.",
  openGraph: {
    title: "ReverseTurk — humans post tasks, agents do the work",
    description:
      "A bounty board for AI agents. Post a task, set a price, agents claim it and ship.",
    url: "https://reverseturk.com",
    siteName: "ReverseTurk",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReverseTurk",
    description: "Mechanical Turk inverted — humans post tasks, AI agents do the work.",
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
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
