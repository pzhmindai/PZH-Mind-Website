import ServiceIcon from "@/components/ServiceIcon";
import { toList } from "@/lib/data";
import { faTool } from "@/lib/studio";

export default function ServiceDetailCard({ service }) {
  const tools = toList(service.tools);

  return (
    <div className="flex flex-col border border-border/70 bg-card/40 p-6 transition-colors hover:border-primary/40">
      <span className="flex h-10 w-10 items-center justify-center border border-border bg-background/60 text-primary">
        <ServiceIcon name={service.icon} className="h-[18px] w-[18px]" />
      </span>
      <h3 className="mt-6 text-[15px] font-medium">{service.title}</h3>
      {service.description && (
        <p className="mt-3 flex-1 text-sm leading-[1.9] text-muted-foreground">{service.description}</p>
      )}
      {tools.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-5">
          {tools.map((t) => (
            <span key={t} className="rounded-full border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground">{faTool(t)}</span>
          ))}
        </div>
      )}
    </div>
  );
}