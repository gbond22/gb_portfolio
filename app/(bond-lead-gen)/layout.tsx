import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { ReturnToPortfolio } from "@/components/bond-lead-gen/ReturnToPortfolio";

// Third route-group root layout: the Bond Lead Gen exhibit is its own document
// with its own font (Jost) and theme, fully isolated from the portfolio.
const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bond Lead Gen — More Leads for Tech Companies (archived)",
  description:
    "Archived exhibit of the Bond Lead Gen lead-generation landing page, designed and built by Gavin Bond.",
};

export default function BondLeadGenRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jost.variable} h-full antialiased`}>
      <body className="min-h-full">
        {children}
        <ReturnToPortfolio />
      </body>
    </html>
  );
}
