import jobsData from "../data/jobs.json";

export const slugify = (s = "") =>
  s
    .toString()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Fixed list keeps the menu stable; categories found in data are added too.
export const BASE_CATEGORIES = [
  "Mobile App Development",
  "Web Development",
  "Software Developer",
  "Telecom & Networking",
  "DevOps & Cloud",
  "IT Infrastructure",
  "UI/UX Designer",
  "Graphic Designer",
  "Digital Marketing",
  "Data Analyst",
  "Cyber Security",
  "Sales & Marketing",
  "Customer Support",
  "HR & Admin",
  "Accounts & Finance",
  "Content Writing",
  "Other",
];

export const JOB_TYPES = ["Full Time", "Part Time", "Remote", "Hybrid", "Internship", "Freelance", "Contract"];

// Jobs whose validThrough date has passed are dropped at build time (rebuild daily to keep it fresh).
const today = new Date().toISOString().slice(0, 10);
const liveJobs = jobsData.filter((j) => !j.validThrough || j.validThrough >= today);

export function getAllJobs() {
  return [...liveJobs].sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
}

export const isFlutter = (j) => (j.skills || []).some((s) => /flutter|dart/i.test(s)) || /flutter/i.test(j.title);

export function getJobBySlug(slug) {
  return liveJobs.find((j) => j.slug === slug);
}

export function getCategories() {
  const fromData = liveJobs.map((j) => j.category).filter(Boolean);
  const all = [...new Set([...BASE_CATEGORIES, ...fromData])];
  return all.map((name) => ({
    name,
    slug: slugify(name),
    count: liveJobs.filter((j) => j.category === name).length,
  }));
}

export function getJobTypes() {
  return JOB_TYPES.map((name) => ({
    name,
    slug: slugify(name),
    count: liveJobs.filter((j) => j.jobType === name).length,
  }));
}

// Short location list for the filter dropdown (first place named in each job)
export function getLocations() {
  const short = (l) => (l.startsWith("Remote") ? "Remote" : l.split(/[,/(]/)[0].trim());
  return [...new Set(liveJobs.map((j) => j.location && short(j.location)).filter(Boolean))].sort();
}

export function getCompanies() {
  const map = {};
  for (const j of liveJobs) {
    const slug = slugify(j.company);
    if (!map[slug]) map[slug] = { name: j.company, slug, jobs: 0, locations: new Set() };
    map[slug].jobs++;
    if (j.location) map[slug].locations.add(j.location);
  }
  return Object.values(map)
    .map((c) => ({ ...c, locations: [...c.locations] }))
    .sort((a, b) => b.jobs - a.jobs);
}

export function formatSalary(salary) {
  if (!salary || (!salary.min && !salary.max && !salary.text)) return { amount: "Not disclosed", period: "" };
  if (salary.text) return { amount: salary.text, period: salary.period && !/lpa/i.test(salary.text) ? `/${salary.period}` : "" };
  const SYM = { INR: "₹", USD: "$", EUR: "€", GBP: "£", CAD: "C$", AUD: "A$", AED: "AED ", PHP: "₱", PLN: "PLN ", BRL: "R$", MXN: "MX$" };
  const c = salary.currency || "INR";
  const cur = SYM[c] || c + " ";
  const fmt = (n) => cur + Number(n).toLocaleString(c === "INR" ? "en-IN" : "en-US");
  const amount = salary.min && salary.max && salary.min !== salary.max ? `${fmt(salary.min)} - ${fmt(salary.max)}` : fmt(salary.min || salary.max);
  return { amount, period: salary.period ? `/${salary.period}` : "" };
}

export function relatedJobs(job, n = 4) {
  return getAllJobs()
    .filter((j) => j.slug !== job.slug && (j.category === job.category || j.company === job.company))
    .slice(0, n);
}

// Small version of a job for list pages (keeps HTML light).
export function toCard(j) {
  return {
    slug: j.slug, title: j.title, company: j.company, category: j.category, jobType: j.jobType,
    location: j.location, experience: j.experience, salary: j.salary, postedAt: j.postedAt,
    validThrough: j.validThrough, featured: j.featured, verified: j.verified,
    summary: (j.summary || "").slice(0, 170), skills: (j.skills || []).slice(0, 6),
    apply: { email: j.apply?.email ? 1 : 0 },
  };
}
export const cards = (list) => list.map(toCard);
