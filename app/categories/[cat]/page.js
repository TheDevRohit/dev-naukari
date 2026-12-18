import PageHead from "../../../components/PageHead";
import JobsBrowser from "../../../components/JobsBrowser";
import { getAllJobs, getCategories, getLocations, getJobTypes , cards } from "../../../lib/jobs";

export const dynamicParams = false;
export function generateStaticParams() { return getCategories().map((c) => ({ cat: c.slug })); }
export async function generateMetadata({ params }) {
  const { cat } = await params; const c = getCategories().find((x) => x.slug === cat);
  return { title: `${c.name} Jobs`, description: `Latest ${c.name} jobs and vacancies.` };
}
export default async function Page({ params }) {
  const { cat } = await params; const c = getCategories().find((x) => x.slug === cat);
  return (
    <>
      <PageHead title={`${c.name} Jobs`} subtitle={`${c.count} open ${c.count === 1 ? "position" : "positions"} in ${c.name}`} crumbs={[["Jobs", "/jobs/"], [c.name]]} />
      <div className="container lift">
        <JobsBrowser jobs={cards(getAllJobs().filter((j) => j.category === c.name))} categories={getCategories()} locations={getLocations()} jobTypes={getJobTypes()} lock={{ category: c.name }} />
      </div>
    </>
  );
}
