import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BrandalyzeStateProvider } from "./projects/brandalyze/state";
import { ReturnToPortfolio } from "@/components/brandalyze/ReturnToPortfolio";

// Second root layout (route-group isolation): the Brandalyze section is its
// own document with its own fonts (Geist) and theme (navy/teal), fully
// separate from the portfolio's forest/brass layout. Navigating between the
// two triggers a full document load — it feels like a separate website.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brandalyze",
  description: "Better brand deals, backed by data.",
};

export default function BrandalyzeRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <BrandalyzeStateProvider>{children}</BrandalyzeStateProvider>
        <ReturnToPortfolio />
      </body>
    </html>
  );
}
