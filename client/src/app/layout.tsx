import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Jeevan Dhara - Water Health Monitoring",
  description:
    "Smart Community Health Monitoring and Early Warning System for Water-Borne Diseases in Rural Northeast India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
        <Toaster closeButton />
      </body>
    </html>
  );
}
