import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display-face" });

const title = `${profile.name} — MERN Stack, React & Next.js Developer`;
const description =
  "Software engineer and MERN stack developer in Islamabad with 2.5+ years of experience. React, Next.js, Node.js and TypeScript. Lab Instructor and MS (AI) candidate.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Arige Anjum",
    "React Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Frontend Developer Islamabad",
    "TypeScript",
    "Tailwind CSS",
    "Computer Vision",
  ],
  authors: [{ name: profile.name }],
  openGraph: { title, description, url: "/", siteName: profile.name, type: "profile", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#08080f" },
  ],
};

// Runs before paint so the saved theme never flashes.
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
