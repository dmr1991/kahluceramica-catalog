// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Cormorant_Garamond, Raleway } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { OrderBagProvider } from "@/context/OrderBagContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["300", "400", "500", "600", "700"],
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Kahlu Cerámica",
  description: "Piezas hechas a mano en cerámica.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${cormorant.variable} ${raleway.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <OrderBagProvider>
          <div className="min-h-screen flex flex-col justify-between">
            <div>
              <Navbar />
              <main>{children}</main>
            </div>
            <Footer />
          </div>
        </OrderBagProvider>
      </body>
    </html>
  );
}
