// Turns an exported WhatsApp chat (.txt) into draft job entries.
//
//   npm run import:whatsapp -- path/to/WhatsApp-Chat.txt
//
// Output: data/jobs-draft.json — REVIEW it, fix titles/companies/salaries,
// then copy the good entries into data/jobs.json and run `npm run build`.
// WhatsApp messages are free text, so this is a best-effort first pass.

import fs from "node:fs";
import path from "node:path";

const file = process.argv[2];
if (!file) { console.error("Usage: npm run import:whatsapp -- <chat.txt>"); process.exit(1); }
const raw = fs.readFileSync(file, "utf8").replace(/\u200e|\u202f/g, " ");

// Android: "18/12/26, 10:15 am - Name: text"   iOS: "[18/12/26, 10:15:32 AM] Name: text"
const lineRe = /^\[?(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap]\.?m\.?)?\]?\s*[-–]?\s*([^:]+?):\s([\s\S]*)$/i;

const messages = [];
for (const line of raw.split(/\r?\n/)) {
  const m = line.match(lineRe);
  if (m) {
    let [, d, mo, y, h, mi, ap, sender, text] = m;
    y = y.length === 2 ? "20" + y : y; h = +h;
    if (ap && /p/i.test(ap) && h < 12) h += 12;
    if (ap && /a/i.test(ap) && h === 12) h = 0;
    const iso = `${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")}T${String(h).padStart(2, "0")}:${mi}:00+05:30`;
    messages.push({ date: iso, sender: sender.trim(), text });
  } else if (messages.length) {
    messages[messages.length - 1].text += "\n" + line;
  }
}

const isJob = (t) => /(hiring|vacancy|vacancies|opening|job|position|role|walk.?in|apply|recruit|internship|ctc|salary|experience)/i.test(t) && t.length > 80 && !/<Media omitted>|This message was deleted/i.test(t);
const pick = (t, re) => (t.match(re) || [])[1]?.trim().replace(/[*_]/g, "");
const slugify = (s) => s.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 70);

const CATS = [
  ["Mobile App Development", /flutter|android|ios|react native|kotlin|swift|mobile app/i],
  ["Web Development", /react|angular|vue|node|php|laravel|frontend|front end|backend|full ?stack|web developer|mern|django|wordpress/i],
  ["Software Developer", /java|python|\.net|c\+\+|golang|software (engineer|developer)|sde/i],
  ["UI/UX Designer", /ui\/ux|ux|ui designer|figma|product designer/i],
  ["Graphic Designer", /graphic|canva|photoshop|video editor|motion/i],
  ["Digital Marketing", /digital marketing|seo|smm|social media|google ads|meta ads|performance market/i],
  ["Data Analyst", /data analyst|power bi|tableau|data scien|machine learning|\bai\b|ml engineer/i],
  ["Cloud Computing", /devops|aws|azure|gcp|cloud|kubernetes/i],
  ["Cyber Security", /security|soc analyst|vapt/i],
  ["Sales & Marketing", /sales|business development|bde|marketing executive|telecaller/i],
  ["Customer Support", /customer support|customer service|bpo|call center|voice process|chat process/i],
  ["HR & Admin", /\bhr\b|recruiter|admin|talent acquisition/i],
  ["Accounts & Finance", /account|finance|tally|ca\b|gst/i],
  ["Content Writing", /content writer|copywriter|content writing/i],
];
const TYPES = [["Internship", /intern/i], ["Remote", /remote|work from home|\bwfh\b/i], ["Hybrid", /hybrid/i], ["Part Time", /part.?time/i], ["Contract", /contract/i], ["Freelance", /freelanc/i]];

const seen = new Set();
const jobs = [];
for (const m of messages.filter((x) => isJob(x.text))) {
  const t = m.text.trim();
  const key = t.slice(0, 120).toLowerCase();
  if (seen.has(key)) continue; seen.add(key);

  const title = pick(t, /(?:position|role|job title|designation|profile|hiring(?: for)?)\s*[:\-–]\s*(.+)/i) || t.split("\n").find((l) => l.trim().length > 5)?.replace(/[*_🔥📢🚀✅👉]/g, "").trim().slice(0, 80) || "Job Opening";
  const company = pick(t, /(?:company|organization|organisation|employer)\s*(?:name)?\s*[:\-–]\s*(.+)/i) || pick(t, /\bat\s+([A-Z][\w&. ]{2,40})/) || "Company (update)";
  const location = pick(t, /(?:location|job location|place|city)\s*[:\-–]\s*(.+)/i) || (/remote|work from home/i.test(t) ? "Remote" : "");
  const experience = pick(t, /(?:experience|exp)\s*[:\-–]\s*(.+)/i) || (/fresher/i.test(t) ? "Fresher" : "");
  const salaryText = pick(t, /(?:salary|ctc|package|stipend)\s*[:\-–]\s*(.+)/i);
  const email = (t.match(/[\w.+-]+@[\w-]+\.[\w.]+/) || [])[0] || "";
  const url = (t.match(/https?:\/\/[^\s)]+/) || [])[0] || "";
  const skills = pick(t, /(?:skills?(?: required)?|key skills|tech stack)\s*[:\-–]\s*(.+)/i);
  const category = (CATS.find(([, re]) => re.test(title + " " + t)) || ["Other"])[0];
  const jobType = (TYPES.find(([, re]) => re.test(t)) || ["Full Time"])[0];

  let slug = slugify(`${title} ${company !== "Company (update)" ? company : ""}`) || "job";
  while (jobs.some((j) => j.slug === slug)) slug += "-" + (jobs.length + 1);

  jobs.push({
    id: jobs.length + 1,
    slug,
    title,
    company,
    category,
    jobType,
    location,
    experience,
    salary: salaryText ? { text: salaryText } : null,
    postedAt: m.date,
    validThrough: new Date(new Date(m.date).getTime() + 30 * 864e5).toISOString().slice(0, 10),
    featured: false,
    summary: "",              // ← write a 1–2 line summary in your own words
    description: "",          // ← rewrite the job in your own words (important for AdSense)
    responsibilities: [],
    skills: skills ? skills.split(/,|\/|\|/).map((s) => s.trim()).filter(Boolean).slice(0, 12) : [],
    qualification: pick(t, /(?:qualification|education)\s*[:\-–]\s*(.+)/i) || "",
    apply: { url, email, phone: "", howTo: "" },
    _original: t,             // remove before publishing
  });
}

const out = path.join(process.cwd(), "data", "jobs-draft.json");
fs.writeFileSync(out, JSON.stringify(jobs, null, 2));
console.log(`Read ${messages.length} messages → ${jobs.length} job drafts written to data/jobs-draft.json`);
