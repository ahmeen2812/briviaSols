import type { Metadata, Viewport } from "next";
import { fontSans, fontMono } from "@/config/fonts";
import { Navbar } from "@/components/navigation/Navbar";
import { MotionReadyHandler } from "@/components/shared/MotionReadyHandler";
import { FloatingContactDock } from "@/components/shared/contact-dock";
import "./globals.css";

import { SITE_URL, buildSiteWideSeoJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Brivya Solutions | Digital Products, Web Engineering, Ads & AI Automation",
  description:
    "Brivya Solutions — founded by CEO Ahmed Touqeer Raan and COO Aqsa Imran — engineers custom websites, SaaS platforms, Google & Meta Ads, AI automation, cloud systems, and Office & Google add-ons.",
  applicationName: "Brivya Solutions",
  keywords: [
    "Brivya Solutions",
    "Brivya Solutions official",
    "brivyasols.live",
    "www.brivyasols.live",
    "Ahmed Touqeer Raan",
    "Ahmed Touqeer",
    "Touqeer Raan",
    "Ahmed Raan",
    "Ahmed",
    "Ahmed Touqeer Raan CEO Brivya Solutions",
    "Ahmed Touqeer Raan Full-Stack Developer",
    "Ahmed Touqeer Raan Frontend Developer",
    "Ahmed Touqeer Raan AI Agents",
    "Ahmed Touqeer Raan AI Automation",
    "Aqsa Imran Brivya Solutions",
    "Web Development & Custom Software",
    "Google Ads Performance Marketing",
    "Meta Ads Agency",
    "AI & Business Automation",
    "Google Workspace Add-ons Development",
    "Microsoft Office Add-in Development",
    "Cloud & Technology Solutions",
  ],
  authors: [
    {
      name: "Ahmed Touqeer Raan",
      url: "https://www.linkedin.com/in/ahmed-touqeer-raan-4105503a7/",
    },
  ],
  creator: "Ahmed Touqeer Raan",
  publisher: "Brivya Solutions",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    siteName: "Brivya Solutions",
    url: SITE_URL,
    title:
      "Brivya Solutions | We build digital products. We acquire customers. We automate growth.",
    description:
      "Founded by CEO Ahmed Touqeer Raan, Brivya Solutions engineers modern web platforms, paid customer acquisition campaigns, AI automation systems, and workspace add-ons.",
    images: [
      {
        url: "/images/Brivya Solutions Brand Identity Board.png",
        width: 1200,
        height: 630,
        alt: "Brivya Solutions — Digital Product & Growth Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@brivyasolutions",
    creator: "@ahmedtouqeerr",
    title: "Brivya Solutions | Digital Products, Ads & AI Automation",
    description:
      "Digital product studio and customer acquisition engineering agency led by Founder & CEO Ahmed Touqeer Raan.",
    images: ["/images/Brivya Solutions Brand Identity Board.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable} antialiased`}
    >
      <head>
        {/* Synchronous FOUC Prevention Script:
            Executes BEFORE the browser constructs or paints <body>.
            Tags <html> with js-motion immediately so initial CSS applies on Frame 0. */}
        <script
          id="brivya-fouc-guard"
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js-motion');`,
          }}
        />

        {/* Scoped Pre-Paint Animation Concealment Rule:
            1. Scoped strictly to 'main .will-change-transform' so it NEVER affects the Navbar.
            2. Only active when JavaScript is enabled (html.js-motion).
            3. Respects reduced-motion preferences immediately.
            4. Automatically releases once .motion-ready is added after GSAP initializes. */}
        <style>{`
          @media (prefers-reduced-motion: no-preference) {
            html.js-motion:not(.motion-ready) main .will-change-transform {
              opacity: 0 !important;
              visibility: hidden !important;
            }
          }
        `}</style>

        {/* Google Fonts: Preconnect & Direct Client-Side Stylesheet */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap"
          rel="stylesheet"
        />

        {/* Global Font Variable Injections for Tailwind font-sans & font-mono */}
        <style>{`
          :root {
            --font-sans: 'Instrument Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          }
        `}</style>

        {/* Google Tag & Google Ads Conversion Tracking (GTM-PMB2PGHL + AW-18461273358) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PMB2PGHL"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18461273358"
        />
        <script
          id="google-tag-init"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-18461273358');`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F4F7FC] font-sans text-[#06162C]">
        {/* Global Organization, CEO Knowledge-Graph & Sitelink Navigation Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildSiteWideSeoJsonLd()),
          }}
        />

        {/* Lifecycle synchronization handler */}
        <MotionReadyHandler />

        {/* Floating Navbar */}
        <Navbar />

        {/* Page Content Viewport */}
        <main className="relative pt-28 sm:pt-32">{children}</main>

        {/* Global Right-Edge Architectural Contact Dock */}
        <FloatingContactDock />
      </body>
    </html>
  );
}