import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { toList } from "@/lib/data";
import { STATUS_FA, CATEGORY_FA } from "@/lib/studio";

function Block({ title, text }) {
  if (!text) return null;
  return (
    <div>
      <h3 className="font-heading font-bold text-primary mb-2">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{text}</p>
    </div>
  );
}

function Chips({ title, items }) {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="font-heading font-bold text-primary mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="text-sm px-3 py-1 rounded-md bg-secondary text-secondary-foreground">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(undefined);

  useEffect(() => {
    base44.entities.Project.filter({ slug }, { limit: 1 }).then((r) => setProject(r.items[0] || null));
  }, [slug]);

  if (project === undefined) {
    return (
      <div className="flex justify-center pb-24 pt-48">
        <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (project === null) {
    return (
      <div className="max-w-6xl mx-auto px-4 pb-24 pt-48 text-center">
        <h1 className="font-heading text-2xl font-bold">پروژه پیدا نشد</h1>
        <Link to="/projects" className="text-primary hover:underline mt-4 inline-block">بازگشت به پروژه‌ها ←</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 pb-16 pt-36">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowRight className="w-4 h-4" /> همهٔ پروژه‌ها
      </Link>
      <p className="text-xs text-muted-foreground tracking-widest">{project.brand}</p>
      <h1 className="font-heading text-3xl md:text-4xl font-black mt-2">{project.title}</h1>
      {project.tagline && <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">{project.tagline}</p>}
      <div className="flex flex-wrap items-center gap-2 mt-6">
        {project.status && <span className="text-xs px-2.5 py-1 rounded-md bg-primary/10 text-primary">{STATUS_FA(project.status)}</span>}
        {project.client && <span className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground">{project.client}</span>}
        {toList(project.categories).map((c) => (
          <span key={c} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground">{CATEGORY_FA[c] || c}</span>
        ))}
      </div>

      {project.live_url && (
        <a
          href={project.live_url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 mt-8 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          مشاهده سایت زنده <ExternalLink className="w-4 h-4" />
        </a>
      )}

      {project.cover_image && (
        <img src={project.cover_image} alt={`${project.title} — cover`} className="mt-10 max-h-[560px] w-full rounded-sm border border-border/60 object-cover" loading="eager" decoding="async" />
      )}
      {Array.isArray(project.gallery) && project.gallery.length > 0 && (
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          {project.gallery.map((src, index) => (
            <img key={src} src={src} alt={`${project.title} — gallery ${index + 1}`} className="h-64 w-full rounded-sm border border-border/60 object-cover" loading="lazy" decoding="async" />
          ))}
        </section>
      )}

      <div className="mt-12 space-y-10">
        <Block title="درباره پروژه" text={project.overview} />
        <Block title="هدف" text={project.objective} />
        <Block title="چالش" text={project.challenge} />
        <Block title="راه‌حل" text={project.solution} />
        <Block title="نتیجه" text={project.result} />
        <Chips title="امکانات" items={toList(project.features)} />
        <Chips title="خروجی‌ها" items={toList(project.deliverables)} />
        <Chips title="تکنولوژی‌ها" items={toList(project.technologies)} />
      </div>
    </div>
  );
}