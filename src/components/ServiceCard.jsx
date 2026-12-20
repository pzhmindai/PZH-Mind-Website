import ServiceIcon from "@/components/ServiceIcon";
import { toList } from "@/lib/data";

export default function ServiceCard({ service }) {
  const tools = toList(service.tools);
  return (
    <div className="rounded-xl border border-border/60 bg-card p-6 flex flex-col">
      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
        <ServiceIcon name={service.icon} className="w-5 h-5" />
      </div>
      <h3 className="font-heading font-bold">{service.title}</h3>
      <p className="text-sm text-muted-foreground mt-2 flex-1 leading-relaxed">{service.description}</p>
      {tools.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {tools.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded bg-secondary text-secondary-foreground">{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}