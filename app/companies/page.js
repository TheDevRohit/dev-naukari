import Link from "next/link";
import PageHead from "../../components/PageHead";
import AdSlot from "../../components/AdSlot";
import Avatar from "../../components/Avatar";
import { getCompanies } from "../../lib/jobs";

export const metadata = { title: "Companies", description: "Companies currently hiring." };

export default function Companies() {
  const cos = getCompanies();
  return (
    <>
      <PageHead title="Companies Hiring" subtitle={`${cos.length} companies with open jobs`} crumbs={[["Companies"]]} />
      <div className="container lift">
        <div className="co-grid">
          {cos.map((c) => (
            <Link key={c.slug} href={`/companies/${c.slug}/`} className="co-card" style={{ background: "#fff" }}>
              <Avatar name={c.name} />
              <div><b>{c.name}</b><span>{c.jobs} open {c.jobs === 1 ? "job" : "jobs"}{c.locations[0] ? ` · ${c.locations.slice(0, 2).join(", ")}` : ""}</span></div>
            </Link>
          ))}
        </div>
        <AdSlot size="native" />
      </div>
    </>
  );
}
