"use client";
import { useState } from "react";
import AdSlot from "./AdSlot";
import siteConfig from "../site.config";

/** Fixed ad bar at the bottom of every page: 728x90 on desktop, 320x50 on mobile. Visitors can close it. */
export default function StickyBottomAd() {
  const [open, setOpen] = useState(true);
  if (siteConfig.ads.provider === "none" || !open) return null;
  return (
    <div className="sticky-ad" role="complementary" aria-label="Advertisement">
      <button className="sticky-ad-close" aria-label="Close ad" onClick={() => setOpen(false)}>×</button>
      <AdSlot size="leaderboard" label={false} />
    </div>
  );
}
