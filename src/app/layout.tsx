import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "InnovaCore - Tecnología segura para PyMEs",
  description: "Pentesting express, monitoreo 24/7, desarrollo a medida y soporte técnico. Auditoría inicial sin cargo con autorización.",
  keywords: ["pentesting", "ciberseguridad", "monitoreo", "desarrollo", "soporte", "PyME", "Rosario"],
  authors: [{ name: "InnovaCore" }],
  creator: "InnovaCore",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://innovacore.com.ar",
    title: "InnovaCore - Tecnología segura para PyMEs",
    description: "Pentesting express, monitoreo 24/7, desarrollo a medida y soporte técnico.",
    siteName: "InnovaCore",
  },
  twitter: {
    card: "summary_large_image",
    title: "InnovaCore - Tecnología segura para PyMEs",
    description: "Pentesting express, monitoreo 24/7, desarrollo a medida y soporte técnico.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
