import type { Metadata } from "next";
import localFont from "next/font/local";
import { Agentation } from "agentation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/data/portfolio";
import "./globals.css";

const instrumentSans = localFont({
  src: "../../public/fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  display: "swap",
  weight: "400 700",
});

export const metadata: Metadata = {
  title: `${siteConfig.fullName} - ${siteConfig.primaryTitle} | ${siteConfig.secondaryTitle}`,
  description: siteConfig.heroBio,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <TooltipProvider delayDuration={250} skipDelayDuration={500}>
          {children}
        </TooltipProvider>
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
