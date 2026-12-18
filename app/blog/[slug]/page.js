import PageHead from "../../../components/PageHead";
import AdSlot from "../../../components/AdSlot";
import posts from "../../../data/blog";

export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params; const p = posts.find((x) => x.slug === slug);
  return { title: p.title, description: p.excerpt };
}
export default async function Post({ params }) {
  const { slug } = await params; const p = posts.find((x) => x.slug === slug);
  const [first, ...rest] = p.sections;
  return (
    <>
      <PageHead title={p.title} subtitle={p.excerpt} crumbs={[["Blog", "/blog/"], [p.tag]]} />
      <article className="container page-body prose">
        <Section s={first} />
        <AdSlot size="native" />
        {rest.map((s) => <Section key={s.h} s={s} />)}
      </article>
    </>
  );
}
function Section({ s }) {
  return (<>{s.h && <h2>{s.h}</h2>}{s.p?.map((t, i) => <p key={i}>{t}</p>)}{s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}</>);
}
