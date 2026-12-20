import { faPad } from "@/lib/data";

export default function FocusGrid({ items }) {
  return (
    <div className="grid gap-px overflow-hidden border border-border/70 bg-border/60 sm:grid-cols-2">
      {items.map((f, i) => (
        <div key={f.id} className="bg-background p-6 sm:p-7">
          <span className="text-[11px] text-muted-foreground/50">/{faPad(i + 1)}</span>
          <h3 className="mt-4 text-base font-medium">{f.title}</h3>
          {f.description && (
            <p className="mt-2 text-sm leading-[1.9] text-muted-foreground">{f.description}</p>
          )}
        </div>
      ))}
    </div>
  );
}