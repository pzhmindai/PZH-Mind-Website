import { Image } from "@/components/ui/image";
import CTAButtons from "@/components/CTAButtons";
import { BACKGROUND_URL } from "@/lib/brand";
import { HERO_PILLS } from "@/lib/studio";
import { WRAP } from "@/lib/ui";

function OrbitalCore() {
  return (
    <div className="pzh-orbit-scene" aria-label="PZH Mind intelligent digital systems">
      <div className="pzh-orbit-glow" />
      <div className="pzh-orbit-ring pzh-orbit-ring-a"><span /></div>
      <div className="pzh-orbit-ring pzh-orbit-ring-b"><span /></div>
      <div className="pzh-orbit-ring pzh-orbit-ring-c"><span /></div>
      <div className="pzh-orbit-core"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M35 5 15 35h14l-2 24 23-34H35z" fill="currentColor"/></svg><b>PZH</b></div>
      <span className="pzh-orbit-label pzh-orbit-label-one">AI SYSTEMS</span>
      <span className="pzh-orbit-label pzh-orbit-label-two">AUTOMATION</span>
      <span className="pzh-orbit-label pzh-orbit-label-three">WEB / DIGITAL</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={BACKGROUND_URL} alt="" fittingType="fill" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/70 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="grid-field absolute inset-0 opacity-40" />
      </div>
      <div className={`${WRAP} relative grid min-h-[92vh] items-center gap-8 pb-24 pt-36 lg:grid-cols-[1.05fr_.95fr]`}>
        <div className="relative z-10">
          <div className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /><span className="text-[11px] font-medium text-primary">استودیوی دیجیتال هوشمند</span></div>
          <h1 className="mt-7 max-w-4xl text-[2.1rem] font-semibold leading-[1.35] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.3]">با هوش مصنوعی، هوشمندانه‌تر بسازید.</h1>
          <p className="mt-6 max-w-2xl text-base leading-[2] text-muted-foreground sm:text-[1.0625rem]">وب‌سایت، اتوماسیون و راه‌حل‌های دیجیتال مبتنی بر هوش مصنوعی، طراحی‌شده برای کسب‌وکارهای واقعی.</p>
          <div className="mt-10"><CTAButtons /></div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border/70 pt-6">{HERO_PILLS.map((p) => <span key={p} className="text-[11px] text-muted-foreground">{p}</span>)}</div>
        </div>
        <div className="relative mx-auto flex w-full max-w-[540px] items-center justify-center py-8 lg:py-0"><OrbitalCore /></div>
      </div>
      <div className="flow-line absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}