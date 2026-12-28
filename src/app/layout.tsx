import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://bunn-coffee-ivory.vercel.app"
  ),
  title: "BUNN — Single-Origin Specialty Coffee & Roastery",
  description:
    "An immersive journey from highland coffee cherry to golden espresso crema. Small-batch specialty coffee roasted with quiet precision by BUNN.",
  keywords: [
    "specialty coffee",
    "roastery",
    "single-origin",
    "espresso",
    "cold brew",
    "BUNN",
  ],
  openGraph: {
    title: "BUNN — Single-Origin Specialty Coffee & Roastery",
    description:
      "Follow every bean from olive-green branch to velvety espresso extraction.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/journey-branch.jpg",
        width: 1344,
        height: 756,
        alt: "Dewy ripe crimson coffee cherries on a sunlit forest branch",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#2B1912",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#1a0f0a] text-[#f4ebdd] font-sans antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
