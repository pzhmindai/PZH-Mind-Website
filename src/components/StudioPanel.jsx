import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { WRAP } from "@/lib/ui";

const FACTS = [
  { label: "استودیو", value: "PZH Mind" },
  { label: "تمرکز", value: "وب‌سایت · ایجنت هوش مصنوعی · اتوماسیون" },
  { label: "موقعیت", value: "تهران، ایران" },
  { label: "مسیر کار", value: "ایده ← طراحی ← ساخت ← هوش مصنوعی ← اتوماسیون ← انتشار" },
  { label: "وضعیت", value: "آماده اجرای پروژه", pulse: true }
];

const BULLETS = ["ساخت محصول دیجیتال", "حل مسئله کسب‌وکار", "استفاده عملی از هوش مصنوعی"];

export default function StudioPanel() {
  return (
    <section className="border-t border-border/70 py-20 sm:py-28">
      <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <p className="text-[11px] font-medium text-primary">درباره استودیو</p>
          <h2 className="mt-5 text-[1.65rem] font-semibold leading-[1.45] sm:text-4xl">
            استودیوی دیجیتال مبتنی بر هوش مصنوعی.
          </h2>
          <p className="mt-5 leading-[1.9] text-muted-foreground">
            PZH Mind ایده کسب‌وکار را به محصول واقعی تبدیل می‌کند: وب‌سایت، ایجنت هوش مصنوعی و سیستم‌های اتوماسیون.
            تمرکز ما روی نتیجه و پروژه واقعی است، نه توضیح تئوری درباره هوش مصنوعی.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm text-primary transition-opacity hover:opacity-70">
            بیشتر درباره PZH Mind <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="border border-border/70 bg-card/40 p-6 sm:p-8">
          <p className="border-b border-border/70 pb-4 text-[11px] text-muted-foreground">پنل سیستم</p>
          <div>
            {FACTS.map((f) => (
              <div key={f.label} className="flex items-start justify-between gap-4 border-b border-border/60 py-4 last:border-b-0">
                <span className="pt-1 text-[11px] text-muted-foreground">{f.label}</span>
                <span className="flex items-center gap-2 text-sm font-medium" dir="auto">
                  {f.pulse && <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />}
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}