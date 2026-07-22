import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tenzinkalsang.online'),
  title: "Tenzin Kalsang | Systems & Firmware Engineer",
  description: "Portfolio of Tenzin Kalsang, specializing in bare-metal C, custom OS architecture, and embedded systems.",
  openGraph: {
    title: "Tenzin Kalsang | Systems & Firmware Engineer",
    description: "Building software from the silicon up. Bare-metal C, x86 Assembly, and custom monolithic kernel architecture.",
    url: "https://tenzinkalsang.online",
    siteName: "Tenzin Kalsang Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tenzin Kalsang | Systems Engineer",
    description: "Building software from the silicon up.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-background text-primary min-h-screen flex flex-col selection:bg-accent selection:text-background">
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}
