import siteConfig from "../site.config";
import posts from "../data/blog";
import { getAllJobs, getCategories, getJobTypes, getCompanies } from "../lib/jobs";

export const dynamic = "force-static";
export default function sitemap() {
  const u = (p) => `${siteConfig.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "daily", priority: 1 },
    { url: u("/jobs/"), changeFrequency: "daily", priority: 0.9 },
    ...getAllJobs().map((j) => ({ url: u(`/jobs/${j.slug}/`), lastModified: j.postedAt, priority: 0.8 })),
    ...getCategories().map((c) => ({ url: u(`/categories/${c.slug}/`), priority: 0.6 })),
    ...getJobTypes().map((t) => ({ url: u(`/job-types/${t.slug}/`), priority: 0.6 })),
    ...getCompanies().map((c) => ({ url: u(`/companies/${c.slug}/`), priority: 0.5 })),
    ...posts.map((p) => ({ url: u(`/blog/${p.slug}/`), priority: 0.6 })),
  ];
}
