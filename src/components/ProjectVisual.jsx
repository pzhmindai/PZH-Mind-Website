import ProjectLogoVisual from "@/components/ProjectLogoVisual";

function Bars() {
  return (
    <div className="space-y-2.5" aria-hidden="true">
      <div className="h-1.5 w-full bg-secondary" />
      <div className="h-1.5 w-3/4 bg-secondary" />
      <div className="h-1.5 w-1/2 bg-secondary" />
    </div>
  );
}

function SystemVisual() {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center border border-primary/50 bg-primary/10 font-mono text-[10px] text-primary">PZH</span>
        <span className="text-[10px] text-primary">سیستم</span>
      </div>
      <div className="img-shadow mt-8 border border-border/70 bg-background/60 p-5" dir="ltr">
        <p className="font-display text-xl font-semibold">PZH <span className="font-light text-muted-foreground">Mind</span></p>
        <p className="mb-5 mt-1.5 text-[9px] text-muted-foreground">استودیوی دیجیتال هوشمند</p>
        <Bars />
      </div>
    </>
  );
}

function MenuVisual() {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-semibold tracking-widest" dir="ltr">BURGERISM</span>
        <span className="text-[10px] text-primary">منو</span>
      </div>
      <div className="mt-6 space-y-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="h-10 w-10 shrink-0 bg-secondary" />
            <div className="flex-1 space-y-2">
              <div className="h-1.5 bg-secondary" />
              <div className="h-1.5 w-1/2 bg-secondary" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between border border-primary/40 bg-primary/10 px-4 py-3">
        <span className="text-xs text-muted-foreground">سفارش جاری</span>
        <span className="text-[10px] text-primary">سبد خرید · تسویه</span>
      </div>
    </>
  );
}

function BrandVisual() {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-semibold tracking-[0.3em]" dir="ltr">MERIDIAN</span>
        <span className="text-[10px] text-primary">هویت برند</span>
      </div>
      <div className="img-shadow mt-8 flex h-28 flex-col items-center justify-center border border-border/70 bg-background/60">
        <p className="font-display text-2xl font-light tracking-[0.35em]" dir="ltr">MERIDIAN</p>
        <div className="mt-4 h-px w-16 bg-primary/60" />
      </div>
      <p className="mt-5 text-[10px] text-muted-foreground">لوگو · وب · رابط کاربری</p>
    </>
  );
}

function DefaultVisual({ project }) {
  return (
    <>
      <p className="text-[10px] text-primary" dir="ltr">{project.brand || "پروژه"}</p>
      <p className="mb-8 mt-6 font-display text-2xl font-semibold" dir="ltr">{project.title}</p>
      <Bars />
    </>
  );
}

const VISUALS = { "pzh-mind": SystemVisual, burgerism: MenuVisual, meridian: BrandVisual };

export default function ProjectVisual({ project }) {
  if (project.logo_url) return <ProjectLogoVisual project={project} />;
  const Visual = VISUALS[project.slug];
  return Visual ? <Visual /> : <DefaultVisual project={project} />;
}