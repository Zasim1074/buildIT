import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AbstractVisual } from "@/components/visuals/AbstractVisual";
import { ScrollScene } from "@/components/visuals/ScrollScene";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageSeo } from "@/config/seo-content";
import { createRootMetadata } from "@/lib/seo";
import { globalSchema } from "@/lib/structured-data";
import "./tailwind.css";
import "./globals.css";
import "./navigation.css";
import "./seo.css";
import "./revamp.css";
import "./studio.css";
import "./tech.css";
import "./gallery.css";
import "./polish.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
export const metadata: Metadata = createRootMetadata(pageSeo.home);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={manrope.variable}>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="site-atmosphere"><AbstractVisual /></div>
        <ScrollScene />
        <Header/>
        <main id="main">{children}</main>
        <Footer/>
        <JsonLd data={globalSchema()}/>
      </body>
    </html>
  );
}
