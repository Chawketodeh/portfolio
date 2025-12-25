import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Chawket Odeh | Software Engineering Student & Web Developer",
  description: "Portfolio of Chawket Odeh - Software Engineering student passionate about web and mobile development. Based in Sousse, Tunisia.",
  keywords: ["Software Engineer", "Web Developer", "Mobile Developer", "React", "Node.js", "Portfolio", "Tunisia"],
  authors: [{ name: "Chawket Odeh" }],
  openGraph: {
    title: "Chawket Odeh | Software Engineering Student & Web Developer",
    description: "Portfolio of Chawket Odeh - Software Engineering student passionate about web and mobile development.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chawket Odeh | Software Engineering Student & Web Developer",
    description: "Portfolio of Chawket Odeh - Software Engineering student passionate about web and mobile development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
