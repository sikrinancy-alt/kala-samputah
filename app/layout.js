import "./globals.css";
import { ClientWrapper } from "../components/ClientWrapper";
import { DM_Sans, Jost } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.kalasamputah.com"),
  title: {
    default: "Kala Samputah | Original Art, Commissions & Classes in New Delhi",
    template: "%s | Kala Samputah",
  },
  description: "Explore original paintings, commissioned portraits, wall art and kids' art classes by artist Nancy Sikri at Kala Samputah, New Delhi. Enquire via WhatsApp.",
  applicationName: "Kala Samputah",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://www.kalasamputah.com",
    siteName: "Kala Samputah",
    title: "Kala Samputah | The Art Experience",
    description: "Original art, commission work, kids' art classes, wall art and portraits by Nancy Sikri in New Delhi.",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Kala Samputah | The Art Experience", description: "Original art and commissioned work by Nancy Sikri, New Delhi." },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        {/* Preconnect to critical assets CDN (no-cors for standard img tags) */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        {/* Preload critical above-the-fold fonts */}
        <link rel="preload" href="/fonts/BeausiteFit-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/SF-Pro-Display-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
