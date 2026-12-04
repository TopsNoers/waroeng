import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Waroeng Tops — Daftar Harga",
  description: "Daftar harga dan kelola produk waroeng dengan mudah.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Waroeng Tops", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#176b48", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}