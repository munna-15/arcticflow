import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@config/site";
import { brand } from "@config/brand";
import { contact } from "@config/contact";
import { seo } from "@config/seo";
import { DemoBar } from "@/components/layout/DemoBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { MotionProvider } from "@/components/motion/MotionProvider";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.defaultTitle, template: seo.titleTemplate },
  description: seo.defaultDescription,
  robots: site.isDemo ? { index: false, follow: false } : undefined,
  openGraph: { type: "website", siteName: site.name, locale: seo.locale },
  twitter: { card: seo.twitterCard },
};

export const viewport: Viewport = { themeColor: brand.colors.navy };

const c = brand.colors;
const cssVars = `:root{--c-navy:${c.navy};--c-navy-deep:${c.navyDeep};--c-ink:${c.ink};--c-paper:${c.paper};--c-paper-warm:${c.paperWarm};--c-mist:${c.mist};--c-line:${c.line};--c-blue:${c.blue};--c-blue-soft:${c.blueSoft};--c-accent:${c.accent};--c-accent-dark:${c.accentDark};--f-head:${brand.fonts.heading};--f-body:${brand.fonts.body};--r:${brand.radius}}`;

/** If JavaScript is unavailable, never leave scroll-reveal content hidden. */
const noJsReveal = `[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`;

function jsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
  };
  if (!site.isDemo) {
    data.telephone = contact.phoneDisplay;
    data.email = contact.email;
    data.address = {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postal,
    };
  }
  return JSON.stringify(data);
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: cssVars }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noJsReveal }} />
        </noscript>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link rel="stylesheet" href={brand.fonts.googleFontsHref} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd() }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="absolute -left-[999px] top-0 z-[100] bg-navy px-4 py-3 text-white focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <DemoBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
        </MotionProvider>
      </body>
    </html>
  );
}
