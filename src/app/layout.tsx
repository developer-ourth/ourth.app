import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OURTH — Official Gateway | Website, App & Socials",
  description:
    "Official gateway page for Healing OURTH. Scan QR codes or click to visit our website marketplace, download our mobile app, or connect on social media.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "OURTH — Official Gateway",
    description: "Connect to Healing OURTH Marketplace, Mobile App & Socials",
    url: "https://ourth.app",
    siteName: "OURTH",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={font.className}>
      <body className="min-h-screen bg-[#0D3A27] text-white flex flex-col selection:bg-[#76A52E] selection:text-white">
        {children}
      </body>
    </html>
  );
}
