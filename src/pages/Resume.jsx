import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Loading from "@/components/Loading";
import FounderCard from "@/components/resume/FounderCard";
import FocusGrid from "@/components/resume/FocusGrid";
import SkillGroups from "@/components/resume/SkillGroups";
import CertificateCard from "@/components/resume/CertificateCard";
import { WRAP } from "@/lib/ui";

export default function Resume() {
  const [data, setData] = useState(null);

  useEffect(() => {
    Promise.all([
      base44.entities.ResumeEntry.filter({ type: "focus" }, { sort: "order", limit: 20 }),
      base44.entities.ResumeEntry.filter({ type: "certification" }, { sort: "order", limit: 50 }),
      base44.entities.Skill.filter({}, { sort: "order", limit: 50 })
    ]).then(([focus, certs, skills]) =>
      setData({ focus: focus.items, certs: certs.items, skills: skills.items })
    );
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="بنیان‌گذار"
        title="پویا پژند"
        description="بنیان‌گذار PZH Mind؛ فعال در حوزه فروش، توسعه کسب‌وکار، مدیریت برند و پروژه، با تمرکز بر ساخت محصولات دیجیتال مبتنی بر هوش مصنوعی."
        stats={[
          { label: "نقش", value: "بنیان‌گذار PZH Mind" },
          { label: "تمرکز", value: "کسب‌وکار · برند · محصولات هوش مصنوعی" }
        ]}
      >
        <p className="mt-6 text-xs leading-[1.9] text-muted-foreground">
          مدیر فروش و توسعه کسب‌وکار | مدیر برند و پروژه | سازنده محصولات دیجیتال با تمرکز بر هوش مصنوعی
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#resume"
            className="inline-flex items-center gap-2 rounded-[3px] bg-primary px-7 py-4 text-[13px] font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_34px_-6px_rgba(0,240,255,0.8)]"
          >
            <Eye className="h-4 w-4" /> مشاهده رزومه
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-[3px] border border-foreground/[0.16] px-7 py-4 text-[13px] font-medium transition-colors hover:border-primary/60 hover:text-primary"
          >
            شروع یک پروژه
          </Link>
        </div>
      </PageHeader>

      <section id="resume" className={`${WRAP} grid scroll-mt-24 gap-12 py-20 lg:grid-cols-[380px_1fr] lg:gap-14`}>
        <FounderCard />

        {!data ? (
          <Loading />
        ) : (
          <div className="min-w-0 space-y-24">
            <div>
              <SectionHeading
                num="۰۱"
                eyebrow="تجربه"
                title="تجربه و حوزه‌های کاری"
                description="حوزه‌هایی که در آن‌ها کار اجرایی و مدیریتی انجام شده است."
              />
              <FocusGrid items={data.focus} />
            </div>

            <div>
              <SectionHeading num="۰۲" eyebrow="مهارت" title="مهارت‌ها" />
              <SkillGroups skills={data.skills} />
            </div>

            <div>
              <SectionHeading num="۰۳" eyebrow="دوره‌ها و گواهی‌نامه‌ها" title="دوره‌ها و گواهی‌نامه‌ها" />
              <div className="grid gap-4 sm:grid-cols-2">
                {data.certs.map((c) => (
                  <CertificateCard key={c.id} cert={c} />
                ))}
              </div>
            </div>

            <div>
              <SectionHeading num="۰۴" eyebrow="سوابق" title="تجربه کاری" />
              <div className="border border-border/70 bg-card/40 p-7 sm:p-9">
                <p className="leading-[2] text-muted-foreground">
                  سوابق کاری به‌صورت کلی شامل انجام امور مدیریتی و اداری، برنامه‌ریزی و اجرای پروژه‌های وب و دیجیتال،
                  راه‌اندازی فروشگاه‌های آنلاین، اتوماسیون فرایندها و طراحی راه‌حل‌های هوش مصنوعی برای کسب‌وکارها است؛
                  با تمرکز بر نتیجهٔ واقعی و تحویل سیستم‌هایی که روزانه کار می‌کنند.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      <CTASection
        eyebrow="همکاری با ما"
        title="بیایید پروژه بعدی را با هم شروع کنیم."
        description="اگر به دنبال ساخت یک محصول دیجیتال یا سیستم هوشمند برای کسب‌وکارتان هستید، گفت‌وگو را شروع کنیم."
      />
    </div>
  );
}