import Link from "next/link";

export default function PageHead({ title, subtitle, crumbs = [], children, tall }) {
  return (
    <section className={`phead ${tall ? "phead-tall" : ""}`}>
      <div className="container">
        <nav className="crumbs">
          <Link href="/">Home</Link>
          {crumbs.map(([n, h]) => (
            <span key={n}><span className="sep">/</span>{h ? <Link href={h}>{n}</Link> : <span>{n}</span>}</span>
          ))}
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
