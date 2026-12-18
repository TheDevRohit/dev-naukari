import Link from "next/link";
import siteConfig from "../site.config";
import { ILogo } from "./Icons";

export default function Footer({ categories }) {
  const year = new Date().getFullYear();
  return (
    <footer className="ftr">
      <div className="container ftr-grid">
        <div>
          <Link href="/" className="logo logo-light"><ILogo /> <span>{siteConfig.name}</span></Link>
          <p className="ftr-about">{siteConfig.description}</p>
        </div>
        <div>
          <h4>Resources</h4>
          <Link href="/about-us/">About Us</Link>
          <Link href="/privacy-policy/">Privacy Policy</Link>
          <Link href="/faqs/">FAQs</Link>
          <Link href="/terms/">Terms and Conditions</Link>
          <Link href="/contact-us/">Contact Us</Link>
          <Link href="/disclaimer/">Disclaimer</Link>
        </div>
        <div>
          <h4>Main menu</h4>
          <Link href="/">Home</Link>
          <Link href="/jobs/">Find a Job</Link>
          <Link href="/companies/">Companies</Link>
          <Link href="/blog/">Blog</Link>
          <Link href="/contact-us/">Post a Job</Link>
        </div>
        <div>
          <h4>Top Categories</h4>
          {categories.filter((c) => c.count > 0).concat(categories.filter((c) => c.count === 0)).slice(0, 7).map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`}>{c.name}</Link>
          ))}
        </div>
      </div>
      <div className="container ftr-bottom">
        <span>© {year} {siteConfig.domain}. All rights reserved.</span>
        <span><Link href="/cookie-policy/">Cookie Policy</Link> · <a href="#top">Back to top ↑</a></span>
      </div>
    </footer>
  );
}
