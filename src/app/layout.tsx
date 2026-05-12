import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saima-saleem.vercel.app"),
  title: "Saima Saleem | MERN Stack Developer",
  description:
    "Portfolio of Saima Saleem, a MERN stack developer and software engineering student building scalable, modern web applications.",
  keywords: [
    "Saima Saleem",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Software Engineering Student"
  ],
  openGraph: {
    title: "Saima Saleem | MERN Stack Developer",
    description:
      "Project-focused portfolio for full-stack web development, AI integrations, and scalable modern applications.",
    type: "website",
    url: "https://saima-saleem.vercel.app",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Saima Saleem portfolio preview"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} bg-ink font-sans text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
