import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";

import { Toaster } from "@commons-ui/systems/sonner";
import { Layout } from "@commons-ui/templates/Layout";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Union Bakery", template: "%s | Union Bakery" },
  description: "Handcrafted delights for every occasion. Made fresh daily.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${montserrat.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Layout>{children}</Layout>
        <Toaster theme="light" position="top-center" />
      </body>
    </html>
  );
}
