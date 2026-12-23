import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import QuirkyCursor from "@/components/QuirkyCursor";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08070a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dhruvpanwar.vercel.app"),
  alternates: {
    canonical: "https://dhruvpanwar.vercel.app",
  },
  title: "Dhruv Panwar | Full-Stack Engineer & AI Systems Developer",
  description:
    "Portfolio of Dhruv Panwar — Final Year B.Tech CSE at Vellore Institute of Technology (VIT). Production full-stack systems, RAG microservices, low-latency computer vision, and competitive programming (500+ problems).",
  keywords: [
    "Dhruv Panwar",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "VIT",
    "Vellore Institute of Technology",
    "RAG Microservices",
    "FastAPI",
    "Node.js",
    "LeetCode",
    "PostgreSQL",
    "Prisma",
  ],
  authors: [{ name: "Dhruv Panwar" }],
  openGraph: {
    title: "Dhruv Panwar | Full-Stack Engineer & AI Systems Developer",
    description:
      "Production full-stack platforms, low-latency AI microservices, and high-concurrency architectures.",
    url: "https://dhruvpanwar.vercel.app",
    siteName: "Dhruv Panwar Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhruv Panwar | Full-Stack Engineer & AI Systems Developer",
    description:
      "Production full-stack platforms, low-latency AI microservices, and high-concurrency architectures.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen bg-[#08070a] text-slate-100 antialiased selection:bg-[#ff2a4b]/30 selection:text-[#ffb000] relative">
        <QuirkyCursor />
        {children}
      </body>
    </html>
  );
}
