import PageHead from "../../components/PageHead";
import siteConfig from "../../site.config";

const N = siteConfig.name;
const E = siteConfig.contactEmail;

// Edit these texts to match your business. AdSense reviewers check that these pages exist.
const PAGES = {
  "about-us": {
    title: "About Us",
    sections: [
      { p: [`${N} is a job board that helps job seekers find genuine openings in IT, marketing, design, sales, support and more. We collect openings from employers and recruiters, check the basic details, and publish them in one simple, searchable place.`] },
      { h: "What we do", list: ["Publish new job openings every day", "Let you filter by category, location and job type", "Share career guides on resumes, interviews and salaries", "Remove listings that turn out to be fake or expired"] },
      { h: "For employers", p: [`Want to post a job? Email the job details to ${E} and we'll publish it free of charge.`] },
    ],
  },
  "contact-us": {
    title: "Contact Us",
    sections: [
      { p: [`Questions, job postings, or a listing to report? Email us at ${E}. We usually reply within 1–2 working days.`] },
      { h: "Post a job", p: ["Send the job title, company name, location, salary range, experience required, a short description, and how candidates should apply."] },
      { h: "Report a listing", p: ["If a listing asks for money or looks suspicious, send us the link and we will review and remove it."] },
    ],
  },
  faqs: {
    title: "FAQs",
    sections: [
      { h: `Is ${N} free for job seekers?`, p: ["Yes. We never charge job seekers anything, and genuine employers don't either."] },
      { h: "How do I apply for a job?", p: ["Open the job and use the Apply Now button or the contact details under 'How to apply'. You apply directly to the employer."] },
      { h: "Are the jobs verified?", p: ["We check the basic details before publishing, but we cannot guarantee every employer. Never pay any fee, and report anything suspicious."] },
      { h: "How often are jobs updated?", p: ["New jobs are added every day and expired jobs are removed."] },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    sections: [
      { p: [`This policy explains how ${N} (${siteConfig.domain}) collects and uses information. Last updated: ${new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.`] },
      { h: "Information we collect", p: ["We do not require an account. If you email us, we receive your email address and message. Like most websites, our hosting provider and analytics tools may record standard log data such as IP address, browser type and pages visited."] },
      { h: "Cookies and advertising", p: ["We use cookies to remember your preferences and to measure traffic. We show ads from third-party networks such as Google AdSense and Adsterra. These vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visits to this site and/or other sites on the Internet.", "You can opt out of personalised advertising by visiting Google Ads Settings (adssettings.google.com) or www.aboutads.info."] },
      { h: "Third-party links", p: ["Job listings link to employer websites and contact details. Their privacy practices are their own responsibility."] },
      { h: "Contact", p: [`For privacy questions, email ${E}.`] },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    sections: [
      { p: [`By using ${siteConfig.domain} you agree to these terms.`] },
      { h: "Job listings", p: ["Listings are provided for information only. Employers are responsible for the accuracy of their openings. We may edit or remove any listing at any time."] },
      { h: "No fees", p: ["We never charge job seekers. Do not pay anyone claiming to represent us or an employer listed here."] },
      { h: "Limitation of liability", p: [`${N} is not responsible for hiring decisions, employer conduct, or any loss arising from use of the site or contact with employers.`] },
      { h: "Changes", p: ["We may update these terms. Continued use of the site means you accept the updated terms."] },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    sections: [
      { p: [`${N} is an independent job information website. We are not a recruitment agency and are not affiliated with the employers listed unless stated.`, "We try to keep information accurate and current, but we make no guarantee about completeness or accuracy. Always verify details with the employer before applying, and never pay any fee for a job."] },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    sections: [
      { p: ["Cookies are small text files stored in your browser. We use them to remember your cookie choice, measure site traffic, and allow our advertising partners (Google AdSense, Adsterra) to show and measure ads."] },
      { h: "Managing cookies", p: ["You can block or delete cookies in your browser settings. Some parts of the site may not work as expected without them."] },
    ],
  },
};

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(PAGES).map((page) => ({ page })); }
export async function generateMetadata({ params }) { const { page } = await params; return { title: PAGES[page].title }; }

export default async function InfoPage({ params }) {
  const { page } = await params;
  const d = PAGES[page];
  return (
    <>
      <PageHead title={d.title} crumbs={[[d.title]]} />
      <article className="container page-body prose" style={{ marginTop: -60, background: "#fff", borderRadius: 22, position: "relative" }}>
        {d.sections.map((s, i) => (
          <div key={i}>{s.h && <h2>{s.h}</h2>}{s.p?.map((t, j) => <p key={j}>{t}</p>)}{s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}</div>
        ))}
      </article>
    </>
  );
}
