import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import { toList } from "@/lib/data";
import { STATUS_FA, CATEGORY_FA } from "@/lib/studio";

export default function ProjectCard({ project }) {
  const status = STATUS_FA(project.status);
  const tags = toList(project.categories);
  const to = `/projects/${project.slug}`;

  return (
    <article className="group flex flex-col border border-border/70 bg-card/40 transition-colors hover:border-primary/40">
      <Link to={to} className="img-shadow block min-h-[270px] border-b border-border/70 p-6">
        <ProjectVisual project={project} />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="mono-label text-muted-foreground" dir="ltr">{project.brand || project.title}</span>
          {status && <span className="border border-primary/40 px-2.5 py-1 text-[11px] text-primary">{status}</span>}
        </div>
        <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
        {project.tagline && (
          <p className="mt-3 text-sm leading-[1.9] text-muted-foreground">{project.tagline}</p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="rounded-full border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground">{CATEGORY_FA[t] || t}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <Link to={to} className="text-sm text-primary transition-opacity hover:opacity-70">مطالعه کیس‌استادی</Link>
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              مشاهده سایت <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}