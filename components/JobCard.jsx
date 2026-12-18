import Link from "next/link";
import { formatSalary, slugify } from "../lib/jobs";
import TimeAgo from "./TimeAgo";
import Avatar from "./Avatar";
import { IBag, IPin, ILevel, IClock, IArrow, IBolt, ICheck } from "./Icons";

export default function JobCard({ job }) {
  const sal = formatSalary(job.salary);
  return (
    <article className="jcard">
      <div className="jcard-top">
        <Avatar name={job.company || "?"} />
        <div className="jcard-title">
          <h3><Link href={`/jobs/${job.slug}/`}>{job.title}</Link></h3>
          <Link href={`/companies/${slugify(job.company)}/`} className="company">
            {job.company} {job.verified && <ICheck className="verified" width="15" height="15" />}
          </Link>
        </div>
        {job.featured ? <span className="badge-feat"><IBolt width="12" height="12" /> Featured</span>
          : job.apply?.email ? <span className="badge-mail">Email apply</span> : null}
      </div>
      <div className="chips">
        <span className="chip chip-accent"><IBag /> {job.jobType}</span>
        {job.location && <span className="chip"><IPin /> {job.location}</span>}
        {job.experience && <span className="chip"><ILevel /> {job.experience}</span>}
      </div>
      <p className="jcard-desc">{job.summary || job.description}</p>
      <div className="jcard-foot">
        <div>
          <div className="salary">{sal.amount} <small>{sal.period}</small></div>
          <div className="posted"><IClock width="14" height="14" /> <TimeAgo date={job.postedAt} /></div>
        </div>
        <Link href={`/jobs/${job.slug}/`} className="btn btn-dark">Apply Now <IArrow /></Link>
      </div>
    </article>
  );
}
