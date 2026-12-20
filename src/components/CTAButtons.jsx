import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function CTAButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 rounded-[3px] bg-primary px-7 py-4 text-[13px] font-medium text-primary-foreground transition-shadow duration-300 hover:shadow-[0_0_34px_-6px_rgba(0,240,255,0.8)]"
      >
        شروع یک پروژه <ArrowUpRight className="h-4 w-4" />
      </Link>
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 rounded-[3px] border border-foreground/[0.16] px-7 py-4 text-[13px] font-medium transition-colors hover:border-primary/60 hover:text-primary"
      >
        مشاهده نمونه‌کارها <ArrowLeft className="h-4 w-4" />
      </Link>
    </div>
  );
}