"use client";
import { useState } from "react";
import { ISearch, IGrid, IPin } from "./Icons";

export default function HomeSearch({ categories, locations }) {
  const [q, setQ] = useState(""); const [c, setC] = useState(""); const [l, setL] = useState("");
  const go = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q) p.set("q", q); if (c) p.set("category", c); if (l) p.set("location", l);
    window.location.href = `/jobs/${p.toString() ? "?" + p : ""}`;
  };
  return (
    <form className="filters" onSubmit={go}>
      <div className="filters-row">
        <label className="field grow"><ISearch width="18" height="18" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Job title or skill" /></label>
        <label className="field"><IGrid width="18" height="18" />
          <select value={c} onChange={(e) => setC(e.target.value)}><option value="">All Categories</option>{categories.map((x) => <option key={x.slug}>{x.name}</option>)}</select></label>
        <label className="field"><IPin width="18" height="18" />
          <select value={l} onChange={(e) => setL(e.target.value)}><option value="">All Locations</option>{locations.map((x) => <option key={x}>{x}</option>)}</select></label>
        <button className="btn btn-accent btn-lg" type="submit">Search Jobs</button>
      </div>
    </form>
  );
}
