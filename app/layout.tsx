import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Lumina Hotel | Miami",
    description: "Modern luxury in the heart of Miami.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
        <body className="antialiased bg-[#FAF9F6] text-gray-800 font-inter flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    );
}