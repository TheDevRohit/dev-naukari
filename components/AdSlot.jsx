"use client";
import { useEffect, useRef, useState } from "react";
import siteConfig from "../site.config";

const SIZES = {
  leaderboard: { w: 728, h: 90, adsterraKey: "banner728x90", adsenseSlot: "header" },
  rectangle: { w: 300, h: 250, adsterraKey: "banner300x250", adsenseSlot: "inFeed" },
  mobile: { w: 320, h: 50, adsterraKey: "banner320x50", adsenseSlot: "sticky" },
};

/**
 * One component for every ad on the site.
 *  <AdSlot size="leaderboard" />   728x90
 *  <AdSlot size="rectangle" />     300x250
 *  <AdSlot size="mobile" />        320x50
 *  <AdSlot size="native" />        Adsterra native banner (or AdSense responsive)
 * Switch network in site.config.js → ads.provider.
 */
export default function AdSlot({ size: wanted = "leaderboard", label = true, className = "" }) {
  // 728x90 doesn't fit on phones, so leaderboards switch to the 320x50 unit there
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 760);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const size = wanted === "leaderboard" && isMobile ? "mobile" : wanted;
  const { provider, showPlaceholders, adsterra, adsense } = siteConfig.ads;
  if (provider === "none") return null;

  let inner = null;
  if (provider === "adsterra") {
    if (size === "native") {
      if (adsterra.nativeSrc) inner = <AdsterraNative src={adsterra.nativeSrc} containerId={adsterra.nativeContainerId} />;
    } else {
      const s = SIZES[size];
      const key = adsterra[s.adsterraKey];
      if (key) inner = <AdsterraBanner adKey={key} width={s.w} height={s.h} domain={adsterra.domain} />;
    }
  } else if (provider === "adsense" && adsense.client) {
    const slot = size === "native" ? adsense.slots.inFeed : adsense.slots[SIZES[size]?.adsenseSlot];
    if (slot) inner = <AdsenseUnit client={adsense.client} slot={slot} />;
  }

  if (!inner && !showPlaceholders) return null;
  const dims = SIZES[size] || { w: 728, h: 120 };

  return (
    <div className={`ad-wrap ad-${size} ${className}`}>
      {label && <div className="ad-label">Advertisement</div>}
      {inner || (
        <div className="ad-placeholder" style={{ maxWidth: dims.w, height: dims.h }}>
          Ad space · {size === "native" ? "native" : `${dims.w}×${dims.h}`}
        </div>
      )}
    </div>
  );
}

// Adsterra banners use a global `atOptions`, so each banner runs inside its own
// iframe — that way several banners can live on one page without clashing.
function AdsterraBanner({ adKey, width, height, domain }) {
  const html = `<!doctype html><html><head><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>
<script type="text/javascript">atOptions={'key':'${adKey}','format':'iframe','height':${height},'width':${width},'params':{}};</script>
<script type="text/javascript" src="https://${domain}/${adKey}/invoke.js"></script></body></html>`;
  return (
    <iframe
      title="advertisement"
      srcDoc={html}
      width={width}
      height={height}
      style={{ border: 0, maxWidth: "100%", display: "block", margin: "0 auto" }}
      scrolling="no"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"
    />
  );
}

function AdsterraNative({ src, containerId }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || ref.current.dataset.loaded) return;
    ref.current.dataset.loaded = "1";
    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    s.src = src.startsWith("//") ? "https:" + src : src;
    ref.current.appendChild(s);
  }, [src]);
  return (
    <div ref={ref}>
      <div id={containerId} />
    </div>
  );
}

function AdsenseUnit({ client, slot }) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, []);
  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
