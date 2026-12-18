"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import siteConfig from "../site.config";
import { ILogo, IChevron, IMenu } from "./Icons";

export default function Header({ categories, jobTypes }) {
  const path = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = (p) => (p === "/" ? path === "/" : path.startsWith(p) && !(p === "/job-types" && path.startsWith("/job-types/freelance")));
  const pages = [
    ["About Us", "/about-us/"], ["Contact Us", "/contact-us/"], ["FAQs", "/faqs/"],
    ["Privacy Policy", "/privacy-policy/"], ["Terms & Conditions", "/terms/"], ["Disclaimer", "/disclaimer/"],
  ];
  return (
    <header className="hdr">
      <div className="container hdr-inner">
        <Link href="/" className="logo"><ILogo /> <span>{siteConfig.name}</span></Link>
        <nav className="nav">
          <Link href="/" className={active("/") ? "on" : ""}>Home</Link>
          <Link href="/jobs/" className={active("/jobs") ? "on" : ""}>Jobs List</Link>
          <Dropdown label="Job Type" items={jobTypes.map((t) => [t.name, `/job-types/${t.slug}/`])} on={active("/job-types")} />
          <Dropdown label="Job Categories" items={categories.map((c) => [c.name, `/categories/${c.slug}/`])} on={active("/categories")} wide />
          <Link href="/flutter-jobs/" className={active("/flutter-jobs") ? "on" : ""}>Flutter Jobs</Link>
          <Link href="/job-types/freelance/" className={path.startsWith("/job-types/freelance") ? "on" : ""}>Freelance</Link>
          <Link href="/companies/" className={active("/companies") ? "on" : ""}>Companies</Link>
          <Link href="/blog/" className={active("/blog") ? "on" : ""}>Blog</Link>
        </nav>
        <button className="burger" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}><IMenu /></button>
      </div>
      {mobileOpen && (
        <div className="mnav" onClick={() => setMobileOpen(false)}>
          <Link href="/">Home</Link>
          <Link href="/jobs/">Jobs List</Link>
          <Link href="/flutter-jobs/">Flutter Jobs</Link>
          <Link href="/job-types/freelance/">Freelance</Link>
          <details onClick={(e) => e.stopPropagation()}><summary>Job Type</summary>
            {jobTypes.map((t) => <Link key={t.slug} href={`/job-types/${t.slug}/`} onClick={() => setMobileOpen(false)}>{t.name}</Link>)}
          </details>
          <details onClick={(e) => e.stopPropagation()}><summary>Job Categories</summary>
            {categories.map((c) => <Link key={c.slug} href={`/categories/${c.slug}/`} onClick={() => setMobileOpen(false)}>{c.name}</Link>)}
          </details>
          <Link href="/companies/">Companies</Link>
          <details onClick={(e) => e.stopPropagation()}><summary>Pages</summary>
            {pages.map(([n, h]) => <Link key={h} href={h} onClick={() => setMobileOpen(false)}>{n}</Link>)}
          </details>
          <Link href="/blog/">Blog</Link>
        </div>
      )}
    </header>
  );
}

function Dropdown({ label, items, on, wide }) {
  return (
    <div className={`dd ${on ? "on" : ""}`}>
      <button className="dd-btn">{label} <IChevron width="12" height="12" /></button>
      <div className={`dd-menu ${wide ? "wide" : ""}`}>
        {items.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}
      </div>
    </div>
  );
}
