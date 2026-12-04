import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SearchModal } from "@/components/layout/SearchModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieConsentAndAnalytics } from "@/components/analytics/CookieConsentAndAnalytics";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SugarKids – Dulce Infancia | Productos infantiles hechos a mano en Chile",
    template: "%s | SugarKids – Dulce Infancia",
  },
  description:
    "Tienda online chilena de teepees infantiles, BabySwing, columpios sensoriales y Babynest confeccionados a mano y personalizados con amor. Despachos a todo Chile.",
  keywords: [
    "SugarKids",
    "Dulce Infancia",
    "teepees infantiles Chile",
    "BabySwing",
    "columpio sensorial",
    "babynest Chile",
    "productos infantiles hechos a mano",
    "regalos personalizados niños",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: "SugarKids – Dulce Infancia",
    title: "SugarKids – Dulce Infancia | Boutique infantil artesanal",
    description:
      "Teepees, BabySwing, columpios sensoriales y Babynest confeccionados a mano y personalizados en Chile.",
    images: [
      {
        url: "/images/banners/navidad-2026.jpg",
        width: 1024,
        height: 512,
        alt: "SugarKids – Dulce Infancia",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-sugar-cream text-sugar-ink antialiased">
        <StoreProvider>
          <TopBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <FloatingWhatsApp />
          <SearchModal />
          <CartDrawer />
          <CookieConsentAndAnalytics />
        </StoreProvider>
      </body>
    </html>
  );
}
