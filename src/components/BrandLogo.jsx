import { Image } from "@/components/ui/image";
import { LOGO_URL } from "@/lib/brand";

export default function BrandLogo() {
  return (
    <span className="flex shrink-0 items-center gap-3">
      <Image
        src={LOGO_URL}
        alt="PZH Mind"
        fittingType="fit"
        className="h-9 w-auto max-w-[190px] sm:h-10"
      />
    </span>
  );
}