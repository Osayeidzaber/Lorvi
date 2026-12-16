import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Header, Footer, Preloader } from "@/components/chrome";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: "LORVI Bangladesh — Pre-order streetwear",
  description: "Pre-order imported hoodies, caps, beanies and finds. Worldwide shipping from Bangladesh.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: "LORVI Bangladesh", locale: "en_BD" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable}`}>
      <body className="bg-white font-sans text-ink antialiased">
        <CartProvider>
          <Header />
          <Preloader />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
