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
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@nazoanapinenuts.com</span>
      </aside>
      </body>
    </html>
  );
}
