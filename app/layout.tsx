import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins, Great_Vibes } from "next/font/google";
import data from "@/data/data.json";
import "./globals.css";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import { EnquiryProvider } from "@/components/common/Enquiry/EnquiryContext";
import ScrollAnimations from "@/components/common/Animations/ScrollAnimations";

// Runs before the first paint so sections can wait hidden for their scroll animation (skipped for reduced motion).
const animScript = "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('anim-ready')";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

const metadataData = data.common.Metadata;
const headerData = data.common.Header.variants.DineLuxHeader1;
const footerData = data.common.Footer.variants.DineLuxFooter1;
const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = {
  title: { default: metadataData.title, template: metadataData.titleTemplate },
  description: metadataData.description,
};

export const viewport: Viewport = { themeColor: metadataData.themeColor, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={metadataData.language} className={`${playfair.variable} ${poppins.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: animScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <EnquiryProvider form={sections.ContactFormSection.variants.DineLuxContactForm1} enquiry={sections.Enquiry.variants.DineLuxEnquiry1}>
          <Header data={headerData} />
          <main>{children}</main>
          <Footer data={footerData} />
          <ScrollAnimations />
        </EnquiryProvider>
      </body>
    </html>
  );
}
