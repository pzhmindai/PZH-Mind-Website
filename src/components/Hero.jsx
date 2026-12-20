import { Image } from "@/components/ui/image";
import CTAButtons from "@/components/CTAButtons";
import { BACKGROUND_URL } from "@/lib/brand";
import { HERO_PILLS } from "@/lib/studio";
import { WRAP } from "@/lib/ui";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={BACKGROUND_URL} alt="" fittingType="fill" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/70 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="grid-field absolute inset-0 opacity-40" />
      </div>

      <div className={`${WRAP} relative flex min-h-[92vh] flex-col justify-center pb-24 pt-36`}>
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[11px] font-medium text-primary">استودیوی دیجیتال هوشمند</span>
        </div>

        <h1 className="mt-7 max-w-4xl text-[2.1rem] font-semibold leading-[1.35] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.3]">
          با هوش مصنوعی، هوشمندانه‌تر بسازید.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-[2] text-muted-foreground sm:text-[1.0625rem]">
          وب‌سایت، اتوماسیون و راه‌حل‌های دیجیتال مبتنی بر هوش مصنوعی، طراحی‌شده برای کسب‌وکارهای واقعی.
        </p>

        <div className="mt-10">
          <CTAButtons />
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border/70 pt-6">
          {HERO_PILLS.map((p) => (
            <span key={p} className="text-[11px] text-muted-foreground">{p}</span>
          ))}
        </div>
      </div>

      <div className="flow-line absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}