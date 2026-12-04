import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Pixelify_Sans } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-pixelify",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tafwida H. Suryawan | Product manager for data and AI products",
    template: "%s | Tafwida H. Suryawan",
  },
  description:
    "Portfolio of Tafwida Hesaputra Suryawan, a product manager for data and AI products with 8 years across fintech, telco, EV and B2B.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${pixelify.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div id="site-root">{children}</div>
      </body>
    </html>
  );
}
