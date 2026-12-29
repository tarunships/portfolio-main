import type { Metadata } from "next";
import localFont from "next/font/local";
import { Agentation } from "agentation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { TooltipProvider } from "@/components/ui/tooltip";
import { origin } from "@/lib/seo";
import "./globals.css";

const instrumentSans = localFont({
  src: "../../public/fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  display: "swap",
  weight: "400 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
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
