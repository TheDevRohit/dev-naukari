import PageHead from "../../../components/PageHead";
import JobsBrowser from "../../../components/JobsBrowser";
import { getAllJobs, getCategories, getLocations, getJobTypes, getCompanies , cards } from "../../../lib/jobs";

export const dynamicParams = false;
export function generateStaticParams() { return getCompanies().map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params; const c = getCompanies().find((x) => x.slug === slug);
  return { title: `${c.name} Jobs`, description: `Open jobs at ${c.name}.` };
}
export default async function Page({ params }) {
  const { slug } = await params; const c = getCompanies().find((x) => x.slug === slug);
  return (
    <>
      <PageHead title={c.name} subtitle={`${c.jobs} open ${c.jobs === 1 ? "job" : "jobs"}`} crumbs={[["Companies", "/companies/"], [c.name]]} />
      <div className="container lift">
        <JobsBrowser jobs={cards(getAllJobs().filter((j) => j.company === c.name))} categories={getCategories()} locations={getLocations()} jobTypes={getJobTypes()} lock={{ company: c.name }} showFilters={false} />
      </div>
    </>
  );
}
