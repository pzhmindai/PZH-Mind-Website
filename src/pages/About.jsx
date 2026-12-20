import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { HERO_ART_URL, PROFILE_PHOTO_URL } from "@/lib/brand";
import { PRINCIPLES, FOCUS_AREAS } from "@/lib/studio";
import { faPad } from "@/lib/data";
import { WRAP } from "@/lib/ui";

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="استودیو"
        title="PZH Mind یک استودیوی دیجیتال مبتنی بر هوش مصنوعی است."
        description="کار ما تبدیل ایده کسب‌وکار به سیستم واقعی است: وب‌سایت، ایجنت هوش مصنوعی و اتوماسیون. تمرکز ما روی نتیجه، سرعت اجرا و ساختار قابل توسعه است."
        stats={[
          { label: "مقر", value: "تهران، ایران" },
          { label: "تمرکز", value: "وب‌سایت · هوش مصنوعی · اتوماسیون" },
          { label: "مدل", value: "استودیوی محصول دیجیتال" }
        ]}
      />

      <div className={`${WRAP} py-16 sm:py-20`}>
        <div className="img-shadow border border-border/70 bg-card/40 p-2">
          <Image
            src={HERO_ART_URL}
            alt="فضای استودیوی دیجیتال PZH Mind"
            fittingType="fill"
            className="aspect-[4/3] w-full sm:aspect-[16/7]"
          />
        </div>
      </div>

      <section className="border-t border-border/70 py-20 sm:py-28">
        <div className={WRAP}>
          <SectionHeading
            num="۰۱"
            eyebrow="شیوه کار ما"
            title="چهار اصلی که مسیر هر پروژه را مشخص می‌کند."
            description="PZH Mind به‌جای ادعاهای بزرگ، روی چیزهایی تمرکز می‌کند که در پروژه بعدی شما قابل سنجش باشند."
          />
          <div className="grid gap-px overflow-hidden border border-border/70 bg-border/60 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <div key={p.fa} className="bg-background p-7 sm:p-9">
                <span className="text-[11px] text-muted-foreground/50">/{faPad(i + 1)}</span>
                <h3 className="mt-5 text-lg font-semibold">{p.fa}</h3>
                <p className="mt-2 text-sm leading-[1.9] text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 py-20 sm:py-28">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2`}>
          <div>
            <SectionHeading num="۰۲" eyebrow="حوزه‌های تمرکز" title="تمرکز ما روی چه چیزی است." />
            <ul className="-mt-4 space-y-3">
              {FOCUS_AREAS.map((f) => (
                <li key={f} className="flex items-center gap-3 border-b border-border/60 pb-3 text-sm">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center border border-border/70 bg-card/40 p-7 sm:p-10">
            <p className="leading-[2] text-muted-foreground">
              هر پروژه در PZH Mind با یک هدف مشخص شروع می‌شود و با یک سیستم آماده بهره‌برداری تمام می‌شود؛
              ساختار پروژه‌ها طوری بسته می‌شود که مرحله بعد توسعه، بدون بازنویسی انجام شود.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 py-20 sm:py-28">
        <div className={WRAP}>
          <div className="flex flex-col gap-8 border border-border/70 bg-card/40 p-7 sm:p-10 md:flex-row md:items-center">
            <Image
              src={PROFILE_PHOTO_URL}
              alt="پویا پژند"
              fittingType="fill"
              focalPointY={0.28}
              className="img-shadow h-28 w-28 shrink-0 border border-border"
            />
            <div className="flex-1">
              <p className="text-[11px] font-medium text-primary">بنیان‌گذار</p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">پویا پژند</h2>
              <p className="mt-3 text-sm leading-[1.9] text-muted-foreground">
                مدیر فروش و توسعه کسب‌وکار | مدیر برند و پروژه | سازنده محصولات دیجیتال با تمرکز بر هوش مصنوعی
              </p>
            </div>
            <Link
              to="/resume"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[3px] bg-primary px-7 py-4 text-[13px] font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_34px_-6px_rgba(0,240,255,0.8)]"
            >
              <Eye className="h-4 w-4" /> مشاهده رزومه
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="گام بعدی"
        title="پروژه‌ای در ذهن دارید؟"
        description="ایده را بگویید؛ ما مسیر تبدیل آن به وب‌سایت، AI Agent یا سیستم اتوماسیون را طراحی می‌کنیم."
      />
    </div>
  );
}