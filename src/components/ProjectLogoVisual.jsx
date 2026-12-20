import { Image } from "@/components/ui/image";

const WHITE_BG = new Set(["burgerism"]);

export default function ProjectLogoVisual({ project }) {
  const light = WHITE_BG.has(project.slug);
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-semibold tracking-widest" dir="ltr">
          {project.brand || project.title}
        </span>
        <span className="text-[10px] text-primary">نشان پروژه</span>
      </div>
      <div
        className={`img-shadow mt-6 flex h-44 items-center justify-center overflow-hidden border border-border/70 ${
          light ? "bg-white p-3" : "bg-background/60"
        }`}
      >
        <Image
          src={project.logo_url}
          alt={`نشان ${project.title}`}
          fittingType="fit"
          className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
        />
      </div>
    </>
  );
}