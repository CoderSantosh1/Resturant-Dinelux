import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins, Great_Vibes } from "next/font/google";
import data from "@/data/data.json";
import "./globals.css";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import { CartProvider } from "@/components/common/Cart/CartContext";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

const metadataData = data.common.Metadata;
const headerData = data.common.Header.variants.DineLuxHeader1;
const footerData = data.common.Footer.variants.DineLuxFooter1;

export const metadata: Metadata = {
  title: { default: metadataData.title, template: metadataData.titleTemplate },
  description: metadataData.description,
};

export const viewport: Viewport = { themeColor: metadataData.themeColor, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={metadataData.language} className={`${playfair.variable} ${poppins.variable} ${script.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <CartProvider>
          <Header data={headerData} />
          <main>{children}</main>
          <Footer data={footerData} />
        </CartProvider>
      </body>
    </html>
  );
}
