import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import CapabilityCard from "@/components/CapabilityCard";
import WorkflowSteps from "@/components/WorkflowSteps";
import StudioPanel from "@/components/StudioPanel";
import StackMarquee from "@/components/StackMarquee";
import CTASection from "@/components/CTASection";
import Loading from "@/components/Loading";
import Hero from "@/components/Hero";
import { groupBy } from "@/lib/data";
import { CAPABILITIES } from "@/lib/studio";
import { WRAP } from "@/lib/ui";

export default function Home() {
  const [services, setServices] = useState(null);
  const [projects, setProjects] = useState(null);
  const [stack, setStack] = useState(null);

  useEffect(() => {
    base44.entities.Service.filter({}, { sort: "order", limit: 50 }).then((r) => setServices(r.items));
    base44.entities.Project.filter({ featured: true }, { sort: "order", limit: 10 }).then((r) => setProjects(r.items));
    base44.entities.StackItem.filter({}, { sort: "order", limit: 50 }).then((r) => setStack(r.items));
  }, []);

  const byCategory = services ? groupBy(services, (s) => s.category) : null;

  return (
    <div>
      <Hero />

      <section id="capabilities" className="border-t border-border/70 py-20 sm:py-28">
        <div className={WRAP}>
          <SectionHeading
            num="۰۱"
            eyebrow="توانایی‌ها"
            title="از وب‌سایت تا سیستم هوشمند؛ یک تیم، شش لایه توانایی."
            description="هر پروژه در PZH Mind ترکیبی از توسعه وب، هوش مصنوعی، اتوماسیون، رشد دیجیتال، برندینگ و خلاقیت با هوش مصنوعی است؛ نه یک سرویس جدا، بلکه یک سیستم یکپارچه."
          />
          {!byCategory ? (
            <Loading />
          ) : (
            <div className="grid gap-px overflow-hidden rounded-[4px] border border-border/70 bg-border/60 lg:grid-cols-2">
              {CAPABILITIES.map((cap) => (
                <CapabilityCard key={cap.category} capability={cap} services={byCategory[cap.category] || []} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-border/70 py-20 sm:py-28">
        <div className={WRAP}>
          <div className="flex flex-wrap items-end justify-between gap-x-6">
            <SectionHeading
              num="۰۲"
              eyebrow="نمونه‌کارهای منتخب"
              title="پروژه‌هایی که به محصول واقعی تبدیل شده‌اند."
              description="هر کیس‌استادی از مسئله کسب‌وکار شروع می‌شود و به یک سیستم اجرایی ختم می‌شود؛ از فروشگاه آنلاین تا هویت برند."
            />
            <Link
              to="/projects"
              className="mb-10 inline-flex shrink-0 items-center gap-2 text-sm text-primary transition-opacity hover:opacity-70 md:mb-14"
            >
              همه نمونه‌کارها <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
          {!projects ? (
            <Loading />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <StudioPanel />

      <section className="border-t border-border/70 py-20 sm:py-28">
        <div className={WRAP}>
          <SectionHeading
            num="۰۳"
            eyebrow="مسیر کار هوشمند"
            title="از ایده تا سیستم خودکار، در شش مرحله."
            description="مسیر کار PZH Mind یک خط تولید است: هر مرحله خروجی مشخصی دارد و به مرحله بعد تحویل داده می‌شود."
          />
          <WorkflowSteps />
        </div>
      </section>

      <section className="border-t border-border/70 py-20 sm:py-28">
        <div className={WRAP}>
          <SectionHeading
            num="۰۴"
            eyebrow="ابزارهای ما"
            title="ابزارهایی که واقعاً در پروژه‌ها استفاده می‌کنیم."
            description="استک PZH Mind بر پایه‌ی چیزهایی است که در پروژه‌های واقعی به کار گرفته‌ایم: توسعه وب، اتصال API، اتوماسیون و مدل‌های هوش مصنوعی."
          />
          <StackMarquee items={stack} />
        </div>
      </section>

      <CTASection
        eyebrow="ایده‌ای دارید؟"
        title="یک ایدهٔ کسب‌وکاری دارید؟"
        description="بگویید چه نیاز دارید؛ ایدهٔ شما را به وب‌سایت، راه‌حل هوش مصنوعی، اتوماسیون یا محصول دیجیتال تبدیل می‌کنیم."
      />
    </div>
  );
}