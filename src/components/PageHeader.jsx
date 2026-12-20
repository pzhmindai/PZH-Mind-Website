import { Image } from "@/components/ui/image";
import { BACKGROUND_URL } from "@/lib/brand";
import { WRAP } from "@/lib/ui";

export default function PageHeader({ eyebrow, title, description, stats, children }) {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={BACKGROUND_URL} alt="" fittingType="fill" className="absolute inset-0 h-full w-full opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        <div className="grid-field absolute inset-0 opacity-40" />
      </div>

      <div className={`${WRAP} relative pb-14 pt-36 md:pb-16`}>
        {eyebrow && (
          <p className="text-[11px] font-medium text-primary">{eyebrow}</p>
        )}
        <h1 className="mt-6 max-w-4xl text-3xl font-semibold leading-[1.4] sm:text-5xl sm:leading-[1.35]">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl text-base leading-[2] text-muted-foreground sm:text-[1.0625rem]">{description}</p>
        )}
        {stats && stats.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-border/70 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
                <p className="mt-2 text-sm">{s.value}</p>
              </div>
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}