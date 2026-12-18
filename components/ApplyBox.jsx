"use client";
import { useState } from "react";
import siteConfig from "../site.config";
import { IArrow } from "./Icons";
import { buildEmail } from "../lib/apply";

export default function ApplyBox({ job, salaryText }) {
  const a = job.apply || {};
  const [copied, setCopied] = useState("");
  const email = a.email ? buildEmail(job, salaryText) : null;
  const copy = async (text, what) => {
    try { await navigator.clipboard.writeText(text); } catch {
      const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
    }
    setCopied(what); setTimeout(() => setCopied(""), 1800);
  };
  const fromHimalayas = job.source?.name === "Himalayas";

  return (
    <div className="apply-box" id="how-to-apply">
      <h2 style={{ marginTop: 0 }}>How to apply</h2>

      {email && (
        <>
          <p className="apply-lead">One click opens your mail app with the subject and a ready email for this job. Fill in your details and attach your CV.</p>
          <div className="apply-email">
            <span className="apply-email-addr">{a.email}</span>
            <button className="copy-btn" onClick={() => copy(a.email, "email")}>{copied === "email" ? "Copied ✓" : "Copy email"}</button>
          </div>
          <div className="apply-email small">
            <span><b>Subject:</b> {email.subject}</span>
            <button className="copy-btn" onClick={() => copy(email.subject, "subject")}>{copied === "subject" ? "Copied ✓" : "Copy subject"}</button>
          </div>
          <div className="apply-actions">
            <a className="btn btn-accent btn-lg" href={email.mailto}>Apply via Email <IArrow /></a>
            <button className="btn btn-outline" onClick={() => copy(`To: ${a.email}\nSubject: ${email.subject}\n\n${email.body}`, "all")}>
              {copied === "all" ? "Copied ✓" : "Copy full email"}
            </button>
          </div>
        </>
      )}

      {a.url && (
        <div className="apply-actions">
          <a className="btn btn-dark btn-lg" href={a.url} target="_blank" rel="noopener">
            {fromHimalayas ? "Apply on Himalayas" : "Apply on official link"} <IArrow />
          </a>
          {!email && <button className="btn btn-outline" onClick={() => copy(a.url, "link")}>{copied === "link" ? "Copied ✓" : "Copy link"}</button>}
        </div>
      )}

      {a.phone && (
        <div className="apply-actions">
          <a className="btn btn-dark" href={`tel:${a.phone}`}>Call {a.phone.replace(/^\+91/, "+91 ")}</a>
          <a className="btn btn-outline" href={`https://wa.me/${a.phone.replace(/\D/g, "")}`} target="_blank" rel="nofollow noopener">WhatsApp</a>
        </div>
      )}

      {a.howTo && <p className="apply-howto">{a.howTo}</p>}
      {!a.url && !a.email && !a.phone && !a.howTo && <p>Contact details will be updated soon.</p>}

      {job.source?.name && job.source.name !== "WhatsApp group" && (
        <p className="source-line">
          Source:{" "}
          {job.source.url ? <a href={job.source.url} target="_blank" rel="noopener">{job.source.name}</a> : job.source.name}
          {fromHimalayas && " — the full description and application form are on the original listing."}
        </p>
      )}

      <div className="notice">
        <b>Stay safe:</b> {siteConfig.name} never charges job seekers. Never pay any fee for registration, training, interviews or joining. If an employer asks for money, report it to us.
      </div>
    </div>
  );
}
