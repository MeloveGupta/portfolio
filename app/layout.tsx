import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "./providers";
import portfolio from "./data/portfolio.json";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const heroSection = (portfolio.sections as Array<{ type: string; data?: { name?: string } }>).find((s) => s.type === "hero");
const name = heroSection?.data?.name || "Melove Gupta";

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.meta.siteUrl),
  title: name,
  description: `Explore ${name}'s portfolio`,
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: name,
    description: `Explore ${name}'s World`,
    url: "/",
    siteName: name,
    type: "website",
    images: [{ url: "/logo.png", alt: `Explore ${name}'s World` }],
  },
  twitter: {
    card: "summary_large_image",
    title: name,
    description: `Explore ${name}'s World`,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.png" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body
        className={`${dmSans.variable} antialiased transition-colors duration-300`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
