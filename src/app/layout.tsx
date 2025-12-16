import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MATH LLC - Financial Solutions Provider",
  description: "MATH LLC leads in outsourcing solutions for financials and US tax services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-200 relative min-h-screen`}>
        {/* Background Gradients */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[120px]" />
          <div className="absolute left-10 bottom-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-[140px]" />
          <div className="absolute right-10 top-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-[160px]" />
          <div className="absolute left-1/4 top-1/4 h-56 w-56 rounded-full bg-red-500/10 blur-[130px]" />
          <div className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-blue-600/15 blur-[150px]" />
        </div>

        <Navbar />
        
        <main className="relative z-10 mx-auto flex max-w-6xl flex-col px-6 pb-16 pt-24 sm:px-10 lg:px-14 lg:pb-20 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
