import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Ashish Kumar Mohanty · Full-stack developer for hire",
  description:
    "Freelance full-stack developer in Bengaluru, NVIDIA-certified in agentic AI. I build SaaS apps, AI agents, marketing sites and APIs with React, Next.js, Node.js and Go.",
  openGraph: {
    title: "Ashish Kumar Mohanty · Full-stack developer for hire",
    description: "Freelance full-stack developer in Bengaluru. SaaS apps, AI agents, marketing sites and APIs with React, Next.js, Node.js and Go.",
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@Ashish_k7797" },
};

export const viewport: Viewport = { themeColor: "#050508" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="night-forge" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} antialiased`}>
      <body className="min-h-screen bg-base-100 text-base-content">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
