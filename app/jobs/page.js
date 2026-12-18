import PageHead from "../../components/PageHead";
import JobsBrowser from "../../components/JobsBrowser";
import { getAllJobs, getCategories, getLocations, getJobTypes , cards } from "../../lib/jobs";

export const metadata = { title: "Jobs", description: "Browse the latest job vacancies. Filter by category, location and job type." };

export default function JobsPage() {
  return (
    <>
      <PageHead title="Browse Job Vacancies" subtitle="Showing latest opportunities" crumbs={[["Jobs"]]} />
      <div className="container lift">
        <JobsBrowser jobs={cards(getAllJobs())} categories={getCategories()} locations={getLocations()} jobTypes={getJobTypes()} />
      </div>
    </>
  );
}
