import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { BackgroundEffects } from "@/components/effects/BackgroundEffects";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { profile, siteUrl } from "@/data/portfolio";
import "./site.css";
import "./sections.css";
import "./responsive.css";
import "./polish.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Chawket Odeh | Junior Full-Stack Software Engineer",
  description:
    "Portfolio of Chawket Odeh, a junior full-stack software engineer specializing in React, Next.js, Node.js, Express.js, MySQL, MongoDB and production web applications.",
  keywords: [
    "Chawket Odeh",
    "Junior Full-Stack Software Engineer",
    "React developer Tunisia",
    "Next.js developer",
    "Node.js developer",
    "MySQL",
    "MongoDB",
    "Sousse software engineer",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  category: "technology",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${profile.name} Portfolio`,
    title: "Chawket Odeh | Junior Full-Stack Software Engineer",
    description:
      "Full-stack engineer building responsive interfaces, reliable APIs and production-ready digital platforms.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Chawket Odeh - Junior Full-Stack Software Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chawket Odeh | Junior Full-Stack Software Engineer",
    description:
      "Full-stack engineer building responsive interfaces, reliable APIs and production-ready digital platforms.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <BackgroundEffects />
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
