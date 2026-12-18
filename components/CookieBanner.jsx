"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { setShow(!localStorage.getItem("cookie-ok")); } catch { setShow(true); }
  }, []);
  if (!show) return null;
  return (
    <div className="cookie">
      <p>Your experience on this site will be improved by allowing cookies.</p>
      <Link href="/cookie-policy/">Cookie Policy</Link>
      <button className="btn btn-accent" onClick={() => { try { localStorage.setItem("cookie-ok", "1"); } catch {} setShow(false); }}>
        Accept cookies
      </button>
    </div>
  );
}
