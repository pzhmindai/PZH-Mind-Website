import { Image } from "@/components/ui/image";
import { GOLDEN_LOGO_URL, PROFILE_PHOTO_URL } from "@/lib/brand";

const FACTS = [
  { label: "مقر", value: "تهران، ایران" },
  { label: "استودیو", value: "PZH Mind" }
];

export default function FounderCard() {
  return (
    <aside className="self-start border border-border/70 bg-card/40 p-5 sm:p-6 lg:sticky lg:top-28">
      <div className="relative">
        <Image
          src={PROFILE_PHOTO_URL}
          alt="پویا پژند، بنیان‌گذار PZH Mind"
          fittingType="fill"
          focalPointX={0.5}
          focalPointY={0.3}
          className="img-shadow aspect-[4/5] w-full"
        />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-primary" />
        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-primary" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-primary" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-primary" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-4 text-sm font-medium text-primary">
          بنیان‌گذار
        </span>
      </div>

      <p className="mt-6 text-sm leading-[1.9] text-muted-foreground">
        تمرکز کاری روی فروش، توسعه کسب‌وکار، مدیریت برند و مدیریت پروژه است؛ و امروز پروژه‌های دیجیتال را با ابزارهای هوش مصنوعی،
        ایجنت‌ها و اتوماسیون پیش می‌برد.
      </p>

      <Image
        src={GOLDEN_LOGO_URL}
        alt="لوگوی طلایی PZH Mind"
        fittingType="fill"
        className="img-shadow mt-6 aspect-[16/7] w-full border border-border/70"
      />

      <dl className="mt-6 divide-y divide-border/60 border-y border-border/60 text-sm">
        {FACTS.map((f) => (
          <div key={f.label} className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] text-muted-foreground">{f.label}</dt>
            <dd dir="auto">{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}