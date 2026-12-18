import Link from "next/link";
import PageHead from "../components/PageHead";
export default function NotFound() {
  return (<><PageHead title="Page not found" subtitle="This job may have expired or the link is wrong." /><div className="container" style={{ padding: 40, textAlign: "center" }}><Link href="/jobs/" className="btn btn-dark btn-lg">Browse all jobs</Link></div></>);
}
