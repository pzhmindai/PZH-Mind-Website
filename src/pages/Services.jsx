import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import ServiceDetailCard from "@/components/ServiceDetailCard";
import StackMarquee from "@/components/StackMarquee";
import CTASection from "@/components/CTASection";
import Loading from "@/components/Loading";
import { groupBy } from "@/lib/data";
import { CAPABILITIES } from "@/lib/studio";
import { WRAP } from "@/lib/ui";

export default function Services() {
  const [services, setServices] = useState(null);
  const [stack, setStack] = useState(null);

  useEffect(() => {
    base44.entities.Service.filter({}, { sort: "order", limit: 50 }).then((r) => setServices(r.items));
    base44.entities.StackItem.filter({}, { sort: "order", limit: 50 }).then((r) => setStack(r.items));
  }, []);

  const grouped = services ? groupBy(services, (s) => s.category) : null;

  return (
    <div>
      <PageHeader
        eyebrow="خدمات"
        title="خدمات و راه‌حل‌های PZH Mind"
        description="شش لایه توانایی که در کنار هم یک سیستم دیجیتال کامل می‌سازند: توسعه وب، هوش مصنوعی، اتوماسیون، رشد دیجیتال، برندینگ و خلاقیت با هوش مصنوعی."
        stats={[
          { label: "لایه‌های توانایی", value: "۶" },
          { label: "تمرکز", value: "نتیجه و پروژه واقعی" },
          { label: "تحویل", value: "از ایده تا انتشار" }
        ]}
      />

      <div className={`${WRAP} space-y-20 py-20`}>
        {!grouped ? (
          <Loading />
        ) : (
          CAPABILITIES.map((cap) => {
            const list = grouped[cap.category] || [];
            if (list.length === 0) return null;
            return (
              <section key={cap.category} id={cap.anchor} className="scroll-mt-28">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-primary">{cap.num}</span>
                  <span className="h-px w-7 bg-muted-foreground/40" />
                </div>
                <h2 className="mb-10 mt-5 text-3xl font-semibold">{cap.fa}</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((s) => (
                    <ServiceDetailCard key={s.id} service={s} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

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
        eyebrow="از اینجا شروع کنید"
        title="مطمئن نیستید کدام سرویس مناسب شماست؟"
        description="توضیح کوتاهی از کسب‌وکار و هدف‌تان بنویسید؛ در پاسخ، مسیر پیشنهادی و ترکیب سرویس‌ها را مشخص می‌کنیم."
      />
    </div>
  );
}