import PageHead from "../../components/PageHead";
import JobsBrowser from "../../components/JobsBrowser";
import { getAllJobs, getCategories, getLocations, getJobTypes, isFlutter , cards } from "../../lib/jobs";

export const metadata = { title: "Flutter Developer Jobs", description: "Latest Flutter and Dart developer jobs — remote, full-time, contract and freelance." };

export default function FlutterJobs() {
  const jobs = getAllJobs();
  const n = jobs.filter(isFlutter).length;
  return (
    <>
      <PageHead title="Flutter Developer Jobs" subtitle={`${n} Flutter & Dart openings — remote, full-time, contract and freelance`} crumbs={[["Jobs", "/jobs/"], ["Flutter"]]} />
      <div className="container lift">
        <JobsBrowser jobs={cards(jobs.filter(isFlutter))} categories={getCategories()} locations={getLocations()} jobTypes={getJobTypes()} lock={{ skill: "Flutter" }} />
      </div>
    </>
  );
}
