import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: "--font-primary",
});

import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  icons: {"icon":"/nazoanapinenuts.ico"},

  title: "nazoanapinenuts",
  description: "Shop premium quality pine nuts, dried fruits, rice, grains, and spices at Nazoana Pine Nuts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="nazoanapinenuts.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/nazoanapinenuts.ico" alt="" width="32" height="32" style={{objectFit:"contain"}} />nazoanapinenuts.com</a></div>
        
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
