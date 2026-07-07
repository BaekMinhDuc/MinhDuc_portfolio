import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://beakminhduc.vercel.app"),
  title: "Ngo Pham Minh Duc | AI Engineer & AI Researcher",
  applicationName: "BaekMinhDuc",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  description:
    "Portfolio of Ngo Pham Minh Duc (BaekMinhDuc), AI Engineer and AI Researcher focused on applied Machine Learning, Computer Vision, Speech AI, model optimization, and Edge AI deployment.",
  keywords: [
    "Ngo Pham Minh Duc",
    "BaekMinhDuc",
    "AI Engineer",
    "AI Researcher",
    "Edge AI Engineer",
    "Computer Vision",
    "Speech AI",
    "NVIDIA Jetson",
    "TensorRT",
  ],
  authors: [{ name: "Ngo Pham Minh Duc", url: "mailto:mcminhduc2004@gmail.com" }],
  creator: "Ngo Pham Minh Duc",
  openGraph: {
    title: "Ngo Pham Minh Duc | AI Engineer & AI Researcher",
    description:
      "AI Engineer and AI Researcher focused on applied Machine Learning, Computer Vision, Speech AI, model optimization, and Edge AI deployment.",
    url: "https://beakminhduc.vercel.app",
    siteName: "BaekMinhDuc",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
