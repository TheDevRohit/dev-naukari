"use client";
import { useEffect } from "react";
import siteConfig from "../site.config";

/** Optional Adsterra Social Bar. Only loads when ads.provider is "adsterra" and socialBarSrc is set. */
export default function SocialBar() {
  useEffect(() => {
    const { provider, adsterra } = siteConfig.ads;
    if (provider !== "adsterra" || !adsterra.socialBarSrc) return;
    const s = document.createElement("script");
    s.src = adsterra.socialBarSrc.startsWith("//") ? "https:" + adsterra.socialBarSrc : adsterra.socialBarSrc;
    s.async = true;
    document.body.appendChild(s);
  }, []);
  return null;
}
