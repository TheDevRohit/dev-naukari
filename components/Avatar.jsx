// Coloured initial tile — colour is picked from the company name so it stays the same everywhere.
const PALETTE = [
  ["#ff6b3d", "#fff"], ["#4f46e5", "#fff"], ["#0ea5a4", "#fff"], ["#f59e0b", "#1e1b4b"],
  ["#ec4899", "#fff"], ["#7c3aed", "#fff"], ["#10b981", "#fff"], ["#0284c7", "#fff"],
];
export default function Avatar({ name = "?", size = "md" }) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const [bg, fg] = PALETTE[h % PALETTE.length];
  return <div className={`avatar avatar-${size}`} style={{ background: bg, color: fg }}>{name.trim().charAt(0).toUpperCase()}</div>;
}
