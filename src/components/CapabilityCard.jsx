import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ServiceIcon from "@/components/ServiceIcon";

export default function CapabilityCard({ capability, services }) {
  return (
    <div className="bg-background">
      <div className="flex h-full flex-col p-7 sm:p-9">
        <div className="flex items-center justify-between gap-4">
          <ServiceIcon name={capability.icon} className="h-[18px] w-[18px] text-primary" />
          <span className="text-[11px] text-muted-foreground/50">/{capability.num}</span>
        </div>
        <h3 className="mt-6 text-xl font-semibold">{capability.fa}</h3>
        <ul className="mt-6 flex-1">
          {services.map((s) => (
            <li key={s.id} className="flex items-center gap-3 border-t border-border/60 py-3 text-sm text-muted-foreground">
              <span className="h-1 w-1 shrink-0 rounded-full bg-primary/70" />
              {s.title}
            </li>
          ))}
        </ul>
        <Link
          to={`/services#${capability.anchor}`}
          className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-primary transition-opacity hover:opacity-70"
        >
          جزئیات و تکنولوژی‌ها <ArrowLeft className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}