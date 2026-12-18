import "./globals.css";
import Script from "next/script";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyBottomAd from "../components/StickyBottomAd";
import CookieBanner from "../components/CookieBanner";
import SocialBar from "../components/SocialBar";
import AdSlot from "../components/AdSlot";
import siteConfig from "../site.config";
import { getCategories, getJobTypes } from "../lib/jobs";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} – Latest Jobs & Vacancies`, template: `%s - ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { siteName: siteConfig.name, type: "website" },
};

export default function RootLayout({ children }) {
  const categories = getCategories();
  const jobTypes = getJobTypes();
  const { provider, adsense } = siteConfig.ads;
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
        />
        {provider === "adsense" && adsense.client && (
          <Script
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.client}`}
          />
        )}
      </head>
      <body id="top">
        <Header categories={categories} jobTypes={jobTypes} />
        <div className="container"><AdSlot size="leaderboard" className="ad-top" /></div>
        <main>{children}</main>
        <Footer categories={categories} />
        <CookieBanner />
        <StickyBottomAd />
        <SocialBar />
      </body>
    </html>
  );
}
