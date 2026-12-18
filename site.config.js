// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — change everything here, nothing else needed
// ─────────────────────────────────────────────────────────────
const siteConfig = {
  name: "devNaukari",                      // ← your site name (placeholder)
  domain: "devnaukari.netlify.app",         // ← your domain, without https://
  url: "https://devnaukari.netlify.app",    // ← full URL, used for SEO + sitemap
  tagline: "Find your next job, faster.",
  description:
    "A job board that connects job seekers with employers. Browse the latest openings, filter by category, location and job type, and apply directly.",
  contactEmail: "contact@devnaukari.netlify.app",
  whatsappChannel: "",                     // optional: link to your WhatsApp channel / group
  jobsPerPage: 12,

  // ── ADS ────────────────────────────────────────────────────
  ads: {
    // "adsterra" | "adsense" | "none"
    provider: "adsterra",

    // Show grey "Ad space" boxes where ads will appear while keys are empty.
    // Set to false before going live.
    showPlaceholders: true,

    // Adsterra: Publisher dashboard → Websites → Get code.
    // Copy the KEY from the code (the long id in atOptions 'key' / in the invoke.js URL).
    adsterra: {
      domain: "www.highperformanceformat.com", // domain shown in your Adsterra code
      banner728x90: "",   // desktop leaderboard  (header + sticky bottom on desktop)
      banner300x250: "",  // in-feed / sidebar box
      banner320x50: "",   // mobile sticky bottom
      // Native Banner: paste the full script src, e.g. "//pl12345.effectivecpmnetwork.com/abc/invoke.js"
      nativeSrc: "",
      nativeContainerId: "", // e.g. "container-abc123" from the Adsterra code
      // Social Bar: paste its full script src (optional, can be intrusive)
      socialBarSrc: "",
    },

    // Google AdSense (after approval). Also put your pub id in public/ads.txt
    adsense: {
      client: "",          // "ca-pub-XXXXXXXXXXXXXXXX"
      slots: { header: "", inFeed: "", detail: "", sticky: "" },
    },
  },
};

export default siteConfig;
