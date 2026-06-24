import type { Metadata } from "next";
import { Source_Sans_3, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  weight: ["300", "400", "600", "700", "800"],
});

const sourceCode = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-source-code",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GitScope - AI-Powered Repository Intelligence",
  description: "Instantly analyze and understand any GitHub repository. Get tech stack details, learning roadmaps, complexity metrics, health scores, and important files analysis.",
  keywords: ["GitHub", "Repository Analysis", "GitScope", "Open Source", "Software Development", "Developer Tools", "AI Code Explainer"],
  authors: [{ name: "GitScope Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${sourceCode.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen bg-background text-text overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
