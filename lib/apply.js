import siteConfig from "../site.config";

// Builds the subject + body that opens in the candidate's mail app.
export function buildEmail(job, salaryText) {
  const a = job.apply || {};
  const subject = a.subject || `Application for ${job.title} – ${job.company}`;
  const lines = [
    "Dear Hiring Team,",
    "",
    `I would like to apply for the ${job.title} position at ${job.company}${job.location ? ` (${job.location})` : ""}, which I found on ${siteConfig.domain}.`,
    "",
    "Job details:",
    `• Role: ${job.title}`,
    `• Company: ${job.company}`,
    job.location && `• Location: ${job.location}`,
    job.experience && `• Experience required: ${job.experience}`,
    job.jobType && `• Job type: ${job.jobType}`,
    salaryText && salaryText !== "Not disclosed" && `• Salary: ${salaryText}`,
    job.skills?.length && `• Key skills: ${job.skills.slice(0, 8).join(", ")}`,
    "",
    "My details:",
    "Name: ",
    "Phone: ",
    "Total experience: ",
    "Current CTC: ",
    "Expected CTC: ",
    "Notice period: ",
    "Current location: ",
    "",
    "Please find my resume attached.",
    "",
    "Regards,",
    "",
  ].filter((l) => typeof l === "string");
  const body = lines.join("\n");
  return { subject, body, mailto: `mailto:${a.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}

export function primaryApplyHref(job, salaryText) {
  const a = job.apply || {};
  if (a.email) return buildEmail(job, salaryText).mailto;
  if (a.url) return a.url;
  if (a.phone) return `tel:${a.phone}`;
  return "#how-to-apply";
}

