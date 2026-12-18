import Link from "next/link";
import PageHead from "../../components/PageHead";
import posts from "../../data/blog";

export const metadata = { title: "Blog", description: "Career tips, interview preparation and job search guides." };

export default function Blog() {
  return (
    <>
      <PageHead title="Career Blog" subtitle="Interview prep, resume tips and salary guides" crumbs={[["Blog"]]} />
      <div className="container lift">
        <div className="blog-grid">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}/`} className="post-card" style={{ background: "#fff" }}>
              <div className="cover"><span>{p.tag}</span></div>
              <div className="pc-body"><h3>{p.title}</h3><p>{p.excerpt}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
