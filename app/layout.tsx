import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import ConditionalFooter from "./components/ConditionalFooter"; // ← yeh change karo

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Anna Pharmacy",
  description: "Anna Pharmacy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}> 
      <body className="min-h-screen overflow-x-hidden m-0 p-0">
        <Navbar />
        <main className="m-0 p-0">
          {children}
        </main>
        <ConditionalFooter /> {/* ← Footer ki jagah yeh */}
      </body>
    </html>
  );
}