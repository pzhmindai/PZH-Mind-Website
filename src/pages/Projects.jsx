import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import LogoGallery from "@/components/LogoGallery";
import CTASection from "@/components/CTASection";
import Loading from "@/components/Loading";
import { WORK_FILTERS, CATEGORY_FA } from "@/lib/studio";
import { WRAP } from "@/lib/ui";

const FILTERS = [{ key: "All", label: "همه" }, ...WORK_FILTERS.map((f) => ({ key: f, label: CATEGORY_FA[f] || f }))];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [projects, setProjects] = useState(null);

  useEffect(() => {
    setProjects(null);
    const query = active === "All" ? {} : { categories: active };
    base44.entities.Project.filter(query, { sort: "order", limit: 50 }).then((r) => setProjects(r.items));
  }, [active]);

  return (
    <div>
      <PageHeader
        eyebrow="نمونه‌کارها"
        title="نمونه‌کارها و کیس‌استادی‌ها"
        description="هر پروژه با مسئله کسب‌وکار شروع می‌شود و با یک سیستم اجرایی تمام می‌شود. این ساختار برای افزودن پروژه‌های بعدی آماده است."
        stats={[
          { label: "پروژه‌ها", value: "PZH Mind · برگریسم · مریدین" },
          { label: "دسته‌بندی‌ها", value: "۸ دسته‌بندی" },
          { label: "قالب ارائه", value: "کیس‌استادی" }
        ]}
      />

      <div className={`${WRAP} py-16`}>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`rounded-full border px-4 py-2.5 text-xs transition-colors ${
                active === key
                  ? "border-primary text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {!projects ? (
            <Loading />
          ) : projects.length === 0 ? (
            <p className="py-16 text-center text-muted-foreground">پروژه‌ای در این دسته ثبت نشده است.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      <LogoGallery />

      <CTASection
        eyebrow="پروژه شما"
        title="پروژه بعدی می‌تواند پروژه شما باشد."
        description="اگر هدف مشخصی دارید، مسیر اجرا را در یک گفت‌وگو مشخص می‌کنیم."
      />
    </div>
  );
}