import type { Metadata, Viewport } from "next";
import { Playfair_Display, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { SmoothScroll, CursorRing } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SearchModal } from "@/components/layout/SearchModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { QuickView } from "@/components/cart/QuickView";
import { FloatingWhatsApp, ScrollProgress, Toast } from "@/components/layout/Chrome";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://genesiaaroma.com"),
  title: {
    default: "Genesia Aroma — Essence of Timeless Luxury",
    template: "%s · Genesia Aroma",
  },
  description:
    "Authentic designer-inspired & niche fragrances crafted for lasting impressions across Bangladesh. Extrait de parfum and EDP, cash on delivery nationwide from Sreepur, Gazipur.",
  keywords: [
    "perfume Bangladesh",
    "Genesia Aroma",
    "niche fragrance Dhaka",
    "extrait de parfum",
    "oud perfume BD",
    "attar Gazipur",
    "designer inspired perfume",
  ],
  openGraph: {
    title: "Genesia Aroma — Essence of Timeless Luxury",
    description:
      "Premium designer-inspired & niche fragrances, crafted for lasting impressions across Bangladesh. 27K+ community · 100% recommended.",
    type: "website",
    locale: "en_BD",
    siteName: "Genesia Aroma",
  },
  twitter: {
    card: "summary_large_image",
    title: "Genesia Aroma — Essence of Timeless Luxury",
    description:
      "Premium designer-inspired & niche fragrances crafted for lasting impressions across Bangladesh.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-obsidian text-bone antialiased">
        <StoreProvider>
          <SmoothScroll>
            <ScrollProgress />
            <CursorRing />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <SearchModal />
            <CartDrawer />
            <QuickView />
            <FloatingWhatsApp />
            <Toast />
          </SmoothScroll>
        </StoreProvider>
      </body>
    </html>
  );
}
