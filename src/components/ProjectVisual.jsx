import { PZH_PROJECT_ART_URL } from "@/lib/brand";

const BASE = "https://base44.app/api/apps/6ac7867843f4886b14440692/files/mp/public/6ac7867843f4886b14440692/";
const PROJECT_LOGOS = {
  "pzh-mind": PZH_PROJECT_ART_URL,
  burgerism: BASE + "30f4154d2_IMG_20260928_141839_845.jpg",
  meridian: BASE + "b79c22ae5_file_0000000089b48210a4294748a13a3636.png",
};

export default function ProjectVisual({ project }) {
  // The PZH Mind project uses its dedicated golden 3D brain artwork.
  const isPzh = project.slug === "pzh-mind";
  const cover = isPzh ? PZH_PROJECT_ART_URL : project.cover_image;
  const logo = isPzh ? PZH_PROJECT_ART_URL : (project.logo_url || PROJECT_LOGOS[project.slug]);
  const src = cover || logo;

  if (src) {
    return (
      <div className={`flex min-h-[220px] w-full items-center justify-center overflow-hidden ${cover ? "bg-black/20 p-0" : "bg-background/70 p-5"}`}>
        <img
          src={src}
          alt={`${project.title} — ${isPzh ? "3D golden brain artwork" : cover ? "project preview" : "project logo"}`}
          className={cover ? "h-[270px] w-full object-cover" : `max-h-[220px] max-w-full object-contain ${project.slug === "burgerism" ? "mix-blend-normal" : ""}`}
          loading="eager"
          decoding="async"
        />
      </div>
    );
  }
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-4 border border-border/60 bg-background/70 p-6 text-center">
      <span className="font-display text-2xl font-semibold tracking-[0.12em]" dir="ltr">{project.brand || project.title}</span>
      <span className="h-px w-16 bg-primary/60" />
      <span className="text-xs text-muted-foreground">PZH MIND · PROJECT</span>
    </div>
  );
}
