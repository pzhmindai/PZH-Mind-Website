import CTAButtons from "@/components/CTAButtons";
import { WRAP } from "@/lib/ui";

export default function CTASection({ eyebrow, title, description }) {
  return (
    <section className="border-t border-border/70 py-20 sm:py-28">
      <div className={WRAP}>
        <div className="relative overflow-hidden border border-border/70 bg-card/40 p-8 sm:p-14">
          <div className="grid-field absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="relative">
            {eyebrow && (
              <p className="text-[11px] font-medium text-primary">{eyebrow}</p>
            )}
            <h2 className="mt-5 max-w-2xl text-[1.65rem] font-semibold leading-[1.45] sm:text-4xl">{title}</h2>
            {description && (
              <p className="mt-5 max-w-xl leading-[1.9] text-muted-foreground">{description}</p>
            )}
            <div className="mt-9">
              <CTAButtons />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}