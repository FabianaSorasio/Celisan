import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { CartProvider } from "@/components/CartProvider";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import VisitTracker from "@/components/VisitTracker";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Celisan | Waffles sin gluten artesanales, desayunos y meriendas",
  description:
    "Celisan elabora waffles sin gluten dulces, salados e integrales. Box de desayuno y merienda, postres, viandas congeladas, panificados y pastas Soy Sin Gluten y otras marcas. Delivery y retiro en San Francisco.",
  verification: {
    google: "LKrWEW1NjQ4S0uS8HgrGSRHa-nLe3-KCKkztVJV0g9M",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${roboto.className} min-h-screen bg-cream text-gray-800 antialiased`}>
        <CartProvider>
          <VisitTracker />
          <Header />
          {children}
          <WhatsAppFloatingButton />
        </CartProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
