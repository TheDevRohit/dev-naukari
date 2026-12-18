import Link from "next/link";
import PageHead from "../../../components/PageHead";
import AdSlot from "../../../components/AdSlot";
import TimeAgo from "../../../components/TimeAgo";
import Avatar from "../../../components/Avatar";
import ApplyBox from "../../../components/ApplyBox";
import { primaryApplyHref } from "../../../lib/apply";
import { getAllJobs, getJobBySlug, formatSalary, relatedJobs, slugify } from "../../../lib/jobs";
import { IMoney, IBag, IPin, ILevel, IArrow, IBolt, ICheck } from "../../../components/Icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllJobs().map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  const desc = `${job.title} at ${job.company}${job.location ? `, ${job.location}` : ""}. ${job.summary || ""}`.slice(0, 160);
  return { title: `${job.title} – ${job.company}`, description: desc, alternates: { canonical: `/jobs/${job.slug}/` } };
}

const EMP_TYPE = { "Full Time": "FULL_TIME", "Part Time": "PART_TIME", Internship: "INTERN", Contract: "CONTRACTOR", Freelance: "CONTRACTOR", Remote: "FULL_TIME", Hybrid: "FULL_TIME" };
const PERIOD = { Monthly: "MONTH", Yearly: "YEAR", Hourly: "HOUR", Weekly: "WEEK", Daily: "DAY" };

// Google for Jobs structured data — this is what gets your jobs into Google's job search box.
function jobPostingSchema(job) {
  const remote = job.jobType === "Remote" || /remote|work from home|wfh/i.test(job.location || "");
  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.description, job.responsibilities?.length ? "Responsibilities: " + job.responsibilities.join("; ") : "", job.skills?.length ? "Skills: " + job.skills.join(", ") : ""].filter(Boolean).join("\n\n"),
    datePosted: job.postedAt,
    validThrough: job.validThrough,
    employmentType: EMP_TYPE[job.jobType] || "FULL_TIME",
    hiringOrganization: { "@type": "Organization", name: job.company },
    directApply: false,
  };
  if (remote) {
    schema.jobLocationType = "TELECOMMUTE";
    schema.applicantLocationRequirements = { "@type": "Country", name: "India" };
  } else {
    schema.jobLocation = { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "IN" } };
  }
  if (job.salary?.min || job.salary?.max) {
    schema.baseSalary = {
      "@type": "MonetaryAmount",
      currency: job.salary.currency || "INR",
      value: { "@type": "QuantitativeValue", minValue: job.salary.min, maxValue: job.salary.max || job.salary.min, unitText: PERIOD[job.salary.period] || "MONTH" },
    };
  }
  return schema;
}

export default async function JobPage({ params }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  const sal = formatSalary(job.salary);
  const related = relatedJobs(job);
  const a = job.apply || {};
  const salaryText = `${sal.amount} ${sal.period}`.trim();
  const primaryHref = primaryApplyHref(job, salaryText);
  const until = job.validThrough ? new Date(job.validThrough).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : null;

  return (
    <>
      {/* Jobs from Himalayas may not be passed to Google Jobs (their API terms), so they get no JobPosting schema */}
      {!job.noSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema(job)) }} />}
      <PageHead crumbs={[["Jobs", "/jobs/"], [job.category, `/categories/${slugify(job.category)}/`]]}>
        <div className="jd-head" style={{ marginTop: 22 }}>
          <Avatar name={job.company} size="lg" />
          <div>
            <div className="tags">
              {job.featured && <span className="badge-feat"><IBolt width="12" height="12" /> Featured</span>}
              {job.sample && <span className="badge-feat badge-sample">Sample</span>}
              <span className="tag-dark">{job.jobType}</span>
            </div>
            <h1>{job.title}</h1>
            <div className="jd-meta">
              <Link href={`/companies/${slugify(job.company)}/`}><b>{job.company}</b></Link>
              {job.verified && <span className="jd-verified"><ICheck width="15" height="15" /> Verified recruiter</span>}
              <span>Posted <TimeAgo date={job.postedAt} /></span>
            </div>
          </div>
          <div className="jd-apply">
            <a href={primaryHref} target={!a.email && a.url ? "_blank" : undefined} rel="noopener" className="btn btn-accent btn-lg">{a.email ? "Apply via Email" : "Apply Now"} <IArrow /></a>
            {until && <small>Apply before {until}</small>}
          </div>
        </div>
      </PageHead>

      <div className="container lift">
        <div className="jd-tiles">
          <Tile icon={<IMoney />} label="Salary" value={`${sal.amount} ${sal.period ? sal.period.replace("/", "/ ") : ""}`} />
          <Tile icon={<IBag />} label="Job type" value={job.jobType} />
          <Tile icon={<IPin />} label="Location" value={job.location || "—"} />
          <Tile icon={<ILevel />} label="Level" value={job.experience || "Any"} />
        </div>

        <AdSlot size="leaderboard" />

        <div className="jd-body">
          <div className="prose">
            <h2>About this role</h2>
            {(job.description || "").split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}

            <h2>Job details</h2>
            <table className="detail-table"><tbody>
              <tr><td>Job title</td><td>{job.title}</td></tr>
              <tr><td>Company</td><td>{job.company}</td></tr>
              <tr><td>Category</td><td>{job.category}</td></tr>
              <tr><td>Employment type</td><td>{job.jobType}</td></tr>
              <tr><td>Location</td><td>{job.location || "—"}</td></tr>
              {job.validThrough && <tr><td>Apply before</td><td>{until}</td></tr>}
              <tr><td>Experience</td><td>{job.experience || "Any"}</td></tr>
              <tr><td>Salary</td><td>{sal.amount} {sal.period}</td></tr>
              {job.qualification && <tr><td>Qualification</td><td>{job.qualification}</td></tr>}
              {job.openings && <tr><td>Openings</td><td>{job.openings}</td></tr>}
            </tbody></table>

            {job.responsibilities?.length > 0 && (<><h2>Roles and responsibilities</h2><ul>{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></>)}

            <AdSlot size="native" />

            {job.requirements?.length > 0 && (<><h2>Requirements</h2><ul>{job.requirements.map((r) => <li key={r}>{r}</li>)}</ul></>)}

            {job.skills?.length > 0 && (<><h2>Key skills</h2><div className="skills">{job.skills.map((s) => <span key={s} className="chip chip-accent">{s}</span>)}</div></>)}

            <ApplyBox job={job} salaryText={salaryText} />
          </div>

          <aside className="side-sticky">
            <AdSlot size="rectangle" />
            {related.length > 0 && (
              <div className="side-card">
                <h3>Similar jobs</h3>
                {related.map((r) => (
                  <Link key={r.slug} href={`/jobs/${r.slug}/`} className="mini-job"><b>{r.title}</b><span>{r.company} · {r.location}</span></Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}

function Tile({ icon, label, value }) {
  return (
    <div className="tile"><div className="tile-ic">{icon}</div><div><small>{label}</small><b>{value}</b></div></div>
  );
}
