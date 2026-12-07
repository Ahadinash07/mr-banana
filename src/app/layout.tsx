import type { Metadata } from "next";
import { Instrument_Sans, Red_Hat_Display, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const redHatDisplay = Red_Hat_Display({ subsets: ["latin"], variable: "--font-red-hat-display" });
const redHatMono = Red_Hat_Mono({ subsets: ["latin"], variable: "--font-red-hat-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://mrbanana.ae"),
  title: {
    default: "MR BANANA - Fresh Fruits & Vegetables Trading LLC | Dubai, UAE",
    template: "%s | MR BANANA Fresh Fruits & Vegetables",
  },
  description:
    "MR BANANA Fresh Fruits & Vegetables Trading LLC is a Dubai-based B2B fresh produce supplier. We supply quality fruits and vegetables to wholesalers, supermarkets, restaurants, and global buyers across Dubai and beyond.",
  keywords: [
    "fresh fruits vegetables Dubai",
    "wholesale produce supplier UAE",
    "MR BANANA Trading",
    "fresh produce import export Dubai",
    "B2B fruit vegetable supplier",
    "banana supplier Dubai",
    "fresh produce Ras Al Khor",
    "wholesale fruits vegetables UAE",
  ],
  authors: [{ name: "MR BANANA Fresh Fruits & Vegetables Trading LLC" }],
  creator: "MR BANANA Trading LLC",
  publisher: "MR BANANA Fresh Fruits & Vegetables Trading LLC",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://mrbanana.ae",
    siteName: "MR BANANA Fresh Fruits & Vegetables",
    title: "MR BANANA - Fresh Fruits & Vegetables Trading LLC | Dubai, UAE",
    description:
      "Dubai-based B2B fresh produce supplier. Quality fruits and vegetables for wholesalers, supermarkets, restaurants, and global buyers.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MR BANANA Fresh Fruits & Vegetables Trading LLC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MR BANANA - Fresh Fruits & Vegetables | Dubai UAE",
    description:
      "Dubai-based B2B fresh produce supplier. Quality fruits and vegetables for wholesalers, supermarkets, restaurants, and global buyers.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://mrbanana.ae",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "your-google-verification-code",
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
      className={`${instrument.variable} ${redHatDisplay.variable} ${redHatMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@600&icon_names=arrow_forward,call,chat,close,location_on,mail,menu,send&display=block"
        />
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai" />
        <meta name="geo.position" content="25.2048;55.2708" />
        <meta name="ICBM" content="25.2048, 55.2708" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
