import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kobraa Chess — Kuasai Papan Catur dari Nol Sampai Taktik",
  description: "Platform tutorial catur interaktif modern. Belajar dari nol hingga kuasai pembukaan dan taktik mematikan tanpa ribet.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${playfair.variable} ${jakarta.variable} dark h-full`}>
      <body className="min-h-full bg-[#07090e] text-[#f1f3f7] font-sans antialiased selection:bg-amber-500/30 selection:text-amber-200">
        <div className="flex min-h-screen">
          {/* Desktop Left Sidebar & Mobile Bottom Dock */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            <Navbar />
            <main className="flex-1 px-4 sm:px-8 py-6 max-w-7xl w-full mx-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
