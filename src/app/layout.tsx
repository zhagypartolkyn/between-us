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
  title: "Between Us – One Question a Day",
  description:
    "Between Us helps couples strengthen their relationship by answering one meaningful question every day.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-b from-[#fff7f4] via-[#ffecec] to-[#f9f5ff] text-slate-900`}
      >
        <div className="min-h-screen flex flex-col">
          <header className="w-full px-4 sm:px-6 py-4 flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-rose-400 to-orange-300 shadow-md flex items-center justify-center text-white text-lg">
                ♥
              </div>
              <span className="font-semibold tracking-tight text-slate-800">
                Between Us
              </span>
            </div>
            <nav className="flex items-center gap-3 text-sm">
              <a
                href="/dashboard"
                className="hidden sm:inline text-slate-700 hover:text-slate-900"
              >
                Dashboard
              </a>
              <a
                href="/today"
                className="hidden sm:inline text-slate-700 hover:text-slate-900"
              >
                Today&apos;s question
              </a>
              <a
                href="/timeline"
                className="hidden sm:inline text-slate-700 hover:text-slate-900"
              >
                Timeline
              </a>
              <a
                href="/auth"
                className="rounded-full bg-slate-900 text-white px-4 py-1.5 text-xs sm:text-sm shadow-md hover:bg-slate-800"
              >
                Log in
              </a>
            </nav>
          </header>
          <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pb-10">
            {children}
          </main>
          <footer className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 text-xs text-slate-500 flex items-center justify-between">
            <span>Between Us · One question a day</span>
            <span>Built for calm, honest conversations</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
