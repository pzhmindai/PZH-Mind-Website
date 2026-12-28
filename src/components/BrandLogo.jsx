export default function BrandLogo({ compact = false }) {
  return (
    <span className={`pzh-brand-lockup inline-flex items-center gap-2.5 ${compact ? "pzh-brand-compact" : ""}`} dir="ltr" aria-label="PZH Mind — Digital AI Studio">
      <svg className="pzh-brand-emblem" viewBox="0 0 64 64" role="img" aria-hidden="true">
        <defs><linearGradient id="pzhNet" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#31c5e8"/><stop offset="1" stopColor="#16a6b7"/></linearGradient></defs>
        <circle cx="32" cy="32" r="26" fill="none" stroke="url(#pzhNet)" strokeWidth="2"/>
        <ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="#31c5e8" strokeWidth="1.4" transform="rotate(-42 32 32)"/>
        <ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="#31c5e8" strokeWidth="1.4" transform="rotate(42 32 32)"/>
        <path d="M12 18 25 29 49 12M9 39l17-10 28 16M19 54l8-21 25-18M15 14l17 18 19 19" fill="none" stroke="#46c7df" strokeWidth="1.2" opacity=".8"/>
        <g fill="#eafcff"><circle cx="12" cy="18" r="2.4"/><circle cx="25" cy="29" r="2.4"/><circle cx="49" cy="12" r="2.4"/><circle cx="9" cy="39" r="2.4"/><circle cx="54" cy="45" r="2.4"/><circle cx="19" cy="54" r="2.4"/><circle cx="52" cy="15" r="2.2"/></g>
        <path d="M30 14 23 34h8l-2 16 13-23h-9l4-13z" fill="#e9fbff" stroke="#27b7d4" strokeWidth="1"/>
      </svg>
      <span className="pzh-brand-type"><strong>PZH <i>MIND</i></strong><small>DIGITAL AI STUDIO</small></span>
    </span>
  );
}