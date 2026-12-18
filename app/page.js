import Link from "next/link";
import PageHead from "../components/PageHead";
import JobCard from "../components/JobCard";
import AdSlot from "../components/AdSlot";
import HomeSearch from "../components/HomeSearch";
import siteConfig from "../site.config";
import { getAllJobs, getCategories, getLocations, getCompanies, isFlutter } from "../lib/jobs";
import { IArrow } from "../components/Icons";

export default function Home() {
  const jobs = getAllJobs();
  const categories = getCategories();
  const withJobs = categories.filter((c) => c.count > 0);
  const homeCats = withJobs.length >= 4 ? withJobs : categories;
  const latest = jobs.slice(0, 6);
  const flutter = jobs.filter(isFlutter).slice(0, 4);
  const freelance = jobs.filter((j) => j.jobType === "Freelance" && j.salary?.period === "Hourly").slice(0, 4);
  return (
    <>
      <PageHead title="Find the job that fits your life" subtitle={`${siteConfig.tagline} Fresh openings every day across IT, marketing, design, sales and more.`} tall>
        <div className="stats">
          <div><b>{jobs.length}+</b><span>Live jobs</span></div>
          <div><b>{getCompanies().length}+</b><span>Companies</span></div>
          <div><b>{categories.filter((c) => c.count).length}</b><span>Categories</span></div>
        </div>
      </PageHead>
      <div className="container lift">
        <HomeSearch categories={categories} locations={getLocations()} />
      </div>

      <section className="section container">
        <div className="section-head">
          <div><h2>Latest jobs</h2><p>Hand-picked openings, updated daily.</p></div>
          <Link href="/jobs/" className="btn btn-dark">View all jobs <IArrow /></Link>
        </div>
        <div className="jgrid">{latest.map((j) => <JobCard key={j.slug} job={j} />)}</div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div><h2>Flutter jobs</h2><p>Flutter &amp; Dart roles — remote, full-time and contract.</p></div>
          <Link href="/flutter-jobs/" className="btn btn-dark">All Flutter jobs <IArrow /></Link>
        </div>
        <div className="jgrid">{flutter.map((j) => <JobCard key={j.slug} job={j} />)}</div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div><h2>Freelance &amp; hourly work</h2><p>Paid-by-the-hour contracts you can do remotely.</p></div>
          <Link href="/job-types/freelance/" className="btn btn-dark">All freelance jobs <IArrow /></Link>
        </div>
        <div className="jgrid">{freelance.map((j) => <JobCard key={j.slug} job={j} />)}</div>
      </section>

      <div className="container"><AdSlot size="native" /></div>

      <section className="section container">
        <div className="section-head"><div><h2>Browse by category</h2><p>Pick a field and see every opening in it.</p></div></div>
        <div className="cat-grid">
          {homeCats.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`} className="cat-card">
              <div className="avatar">{c.name.charAt(0)}</div>
              <div><b>{c.name}</b><span>{c.count} {c.count === 1 ? "job" : "jobs"}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <div className="container">
        <div className="cta">
          <div><h2>Hiring? Post your job for free.</h2><p>Reach thousands of job seekers. Send us the details and we&apos;ll publish it.</p></div>
          <Link href="/contact-us/" className="btn btn-dark btn-lg">Post a job <IArrow /></Link>
        </div>
      </div>
    </>
  );
}
