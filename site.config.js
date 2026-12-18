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
    showPlaceholders: false,

    // Adsterra: Publisher dashboard → Websites → Get code.
    // Copy the KEY from the code (the long id in atOptions 'key' / in the script src).
    adsterra: {
      domain: "bauval.org/22", // domain + path prefix shown in your Adsterra banner code
      banner728x90: "24b60b53daff3c1bf9698f1fa1a6743a",   // desktop leaderboard  (header + sticky bottom on desktop)
      banner300x250: "e19a76a6680c0328ac9672969e142172",  // in-feed / sidebar box
      banner320x50: "7413ee3b2d7769c81b4387841820e857",   // mobile sticky bottom
      // Native Banner: paste the full script src, e.g. "//pl12345.effectivecpmnetwork.com/abc/invoke.js"
      nativeSrc: "https://bauval.org/21/cc154cf729c78e22a5f8b121b109be27",
      nativeContainerId: "container-cc154cf729c78e22a5f8b121b109be27", // e.g. "container-abc123" from the Adsterra code
      // Social Bar: paste its full script src (optional, can be intrusive)
      socialBarSrc: "https://bauval.org/14/e8429c029b498fd5efcb9843a2977f4e",
    },

    // Google AdSense (after approval). Also put your pub id in public/ads.txt
    adsense: {
      client: "",          // "ca-pub-XXXXXXXXXXXXXXXX"
      slots: { header: "", inFeed: "", detail: "", sticky: "" },
    },
  },
};

export default siteConfig;
