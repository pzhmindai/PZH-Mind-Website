import { HEADER_LOGO_URL } from "@/lib/brand";

export default function BrandLogo({ compact = false }) {
  return (
    <span className={`pzh-brand-lockup inline-flex items-center ${compact ? "pzh-brand-compact" : ""}`} dir="ltr" aria-label="PZH Mind — Digital AI Studio">
      <img
        src={HEADER_LOGO_URL}
        alt="PZH Mind"
        className="h-10 w-auto max-w-[190px] object-contain"
        loading="eager"
        decoding="async"
      />
    </span>
  );
}
