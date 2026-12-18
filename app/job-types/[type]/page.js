import PageHead from "../../../components/PageHead";
import JobsBrowser from "../../../components/JobsBrowser";
import { getAllJobs, getCategories, getLocations, getJobTypes , cards } from "../../../lib/jobs";

export const dynamicParams = false;
export function generateStaticParams() { return getJobTypes().map((t) => ({ type: t.slug })); }
export async function generateMetadata({ params }) {
  const { type } = await params; const t = getJobTypes().find((x) => x.slug === type);
  return { title: `${t.name} Jobs`, description: `Latest ${t.name.toLowerCase()} jobs and vacancies.` };
}
export default async function Page({ params }) {
  const { type } = await params; const t = getJobTypes().find((x) => x.slug === type);
  return (
    <>
      <PageHead title={`${t.name} Jobs`} subtitle={`All ${t.name.toLowerCase()} openings, newest first`} crumbs={[["Jobs", "/jobs/"], [t.name]]} />
      <div className="container lift">
        <JobsBrowser jobs={cards(getAllJobs().filter((j) => j.jobType === t.name))} categories={getCategories()} locations={getLocations()} jobTypes={getJobTypes()} lock={{ jobType: t.name }} />
      </div>
    </>
  );
}
