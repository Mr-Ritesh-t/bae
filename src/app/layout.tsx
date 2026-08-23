import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import { TopNavigation } from "@/components/layout/TopNavigation";
import { BottomNavigation } from "@/components/layout/BottomNavigation";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hey, Albina 💙",
  description: "A personal digital diary",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${caveat.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-slate-50 text-gray-blue font-sans" suppressHydrationWarning>
        <main className="flex-1 w-full max-w-md mx-auto min-h-screen shadow-2xl bg-[#F8FCFF] overflow-hidden relative flex flex-col">
          <TopNavigation />
          {children}
          <BottomNavigation />
        </main>
      </body>
    </html>
  );
}
