import { LOGO_URL } from "@/lib/brand";

export default function BrandLogo() {
  return (
    <span className="flex shrink-0 items-center" dir="ltr">
      <img
        src={LOGO_URL}
        alt="PZH Mind — Digital AI Studio"
        className="h-11 w-auto max-w-[190px] object-contain sm:h-12"
        loading="eager"
        decoding="async"
      />
    </span>
  );
}
