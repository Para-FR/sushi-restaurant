import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sakura Sushi | Restaurant Japonais Authentique",
    template: "%s | Sakura Sushi",
  },
  description:
    "Découvrez Sakura Sushi, votre restaurant japonais au coeur de Paris. Sushis frais, makis savoureux et spécialités japonaises préparés par nos maîtres sushi.",
  keywords: [
    "sushi",
    "restaurant japonais",
    "maki",
    "sashimi",
    "Paris",
    "cuisine japonaise",
  ],
  openGraph: {
    title: "Sakura Sushi | Restaurant Japonais Authentique",
    description:
      "Découvrez Sakura Sushi, votre restaurant japonais au coeur de Paris.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
