import type { Metadata } from "next";
import Link from "next/link";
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
  title: "ResumeLabs",
  description: "Optimize resumes, write cover letters, and prep interviews with AI",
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
        <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 text-white">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="font-bold">ResumeLabs</Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/welcome" className="hover:underline opacity-90">Welcome</Link>
              <Link href="/" className="hover:underline opacity-90">Tools</Link>
              <Link href="/offerings" className="hover:underline opacity-90">What We Have to Offer</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
