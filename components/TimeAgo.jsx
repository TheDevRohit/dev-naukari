"use client";
import { useEffect, useState } from "react";

const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export function timeAgo(date) {
  const s = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return "just now";
  const units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
  for (const [u, sec] of units) {
    const n = Math.floor(s / sec);
    if (n >= 1) return `${n} ${u}${n > 1 ? "s" : ""} ago`;
  }
  return "just now";
}

/** Shows the date on the server render, then "8 hours ago" in the browser (the site is static, so this stays fresh). */
export default function TimeAgo({ date }) {
  const [text, setText] = useState(fmtDate(date));
  useEffect(() => setText(timeAgo(date)), [date]);
  return <time dateTime={date}>{text}</time>;
}
