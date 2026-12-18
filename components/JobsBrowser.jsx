"use client";
import { useEffect, useMemo, useState, Fragment } from "react";
import JobCard from "./JobCard";
import AdSlot from "./AdSlot";
import siteConfig from "../site.config";
import { ISearch, IGrid, IPin, IReset } from "./Icons";

/**
 * Search + filters + paginated job grid. All filtering runs in the browser,
 * so it works on a fully static site.
 *  lock = { category } | { jobType } | { company } fixes one filter (used on category/type/company pages)
 */
export default function JobsBrowser({ jobs, categories, locations, jobTypes, lock = {}, showFilters = true }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(lock.category || "");
  const [location, setLocation] = useState("");
  const [type, setType] = useState(lock.jobType || "");
  const [applied, setApplied] = useState({ q: "", category: lock.category || "", location: "", type: lock.jobType || "" });
  const [page, setPage] = useState(1);

  // read ?q=&category=&location=&type= from the URL (home page search sends these)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const init = {
      q: p.get("q") || "",
      category: lock.category || p.get("category") || "",
      location: p.get("location") || "",
      type: lock.jobType || p.get("type") || "",
    };
    setQ(init.q); setCategory(init.category); setLocation(init.location); setType(init.type);
    setApplied(init);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const term = applied.q.trim().toLowerCase();
    const today = new Date().toISOString().slice(0, 10);
    return jobs.filter((j) => {
      if (j.validThrough && j.validThrough < today) return false; // hide jobs that expired after the last build
      if (lock.company && j.company !== lock.company) return false;
      if (lock.skill && !(j.skills || []).some((s) => s.toLowerCase().includes(lock.skill.toLowerCase())) && !j.title.toLowerCase().includes(lock.skill.toLowerCase())) return false;
      if (applied.category && j.category !== applied.category) return false;
      if (applied.location && !(j.location || "").toLowerCase().includes(applied.location.toLowerCase())) return false;
      if (applied.type && j.jobType !== applied.type) return false;
      if (term) {
        const hay = [j.title, j.company, j.category, j.location, ...(j.skills || [])].join(" ").toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [jobs, applied, lock.company, lock.skill]);

  const per = siteConfig.jobsPerPage;
  const pages = Math.max(1, Math.ceil(filtered.length / per));
  const shown = filtered.slice((page - 1) * per, page * per);

  const apply = (over = {}) => {
    const next = { q, category, location, type, ...over };
    setApplied(next);
    setPage(1);
    const p = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => v && !(k === "category" && lock.category) && !(k === "type" && lock.jobType) && p.set(k, v));
    window.history.replaceState(null, "", p.toString() ? `?${p}` : window.location.pathname);
  };
  const reset = () => {
    setQ(""); setLocation("");
    if (!lock.category) setCategory("");
    if (!lock.jobType) setType("");
    apply({ q: "", location: "", category: lock.category || "", type: lock.jobType || "" });
  };

  return (
    <>
      {showFilters && (
        <form className="filters" onSubmit={(e) => { e.preventDefault(); apply(); }}>
          <div className="filters-row">
            <label className="field grow">
              <ISearch width="18" height="18" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Job title or skill" />
            </label>
            <label className="field">
              <IGrid width="18" height="18" />
              <select value={category} disabled={!!lock.category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
              </select>
            </label>
            <label className="field">
              <IPin width="18" height="18" />
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="">All Locations</option>
                {locations.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </label>
            <button className="btn btn-accent btn-lg" type="submit">Apply Filters</button>
          </div>
          {!lock.jobType && (
            <div className="filters-types">
              <span>Job type:</span>
              {jobTypes.map((t) => (
                <button type="button" key={t.slug} className={`pill ${applied.type === t.name ? "on" : ""}`}
                  onClick={() => { const v = applied.type === t.name ? "" : t.name; setType(v); apply({ type: v }); }}>
                  {t.name}
                </button>
              ))}
              <button type="button" className="reset" onClick={reset}><IReset width="14" height="14" /> Reset</button>
            </div>
          )}
        </form>
      )}

      <div className="results-head">
        <h2>{filtered.length} {filtered.length === 1 ? "job" : "jobs"} available</h2>
        <span className="muted">Newest first</span>
      </div>

      {shown.length === 0 ? (
        <div className="empty">No jobs match these filters. <button className="link" onClick={reset}>Clear filters</button></div>
      ) : (
        <div className="jgrid">
          {shown.map((job, i) => (
            <Fragment key={job.slug}>
              <JobCard job={job} />
              {(i + 1) % 6 === 0 && i !== shown.length - 1 && (
                <div className="jgrid-ad"><AdSlot size="native" /></div>
              )}
            </Fragment>
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav className="pager" aria-label="Pages">
          <button disabled={page === 1} onClick={() => { setPage(page - 1); window.scrollTo({ top: 300, behavior: "smooth" }); }}>‹ Prev</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={n === page ? "on" : ""} onClick={() => { setPage(n); window.scrollTo({ top: 300, behavior: "smooth" }); }}>{n}</button>
          ))}
          <button disabled={page === pages} onClick={() => { setPage(page + 1); window.scrollTo({ top: 300, behavior: "smooth" }); }}>Next ›</button>
        </nav>
      )}
    </>
  );
}
