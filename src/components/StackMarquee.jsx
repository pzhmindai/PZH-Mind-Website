import { STACK_CATEGORY_FA } from "@/lib/studio";

export default function StackMarquee({ items }) {
  const list = items || [];
  if (list.length === 0) return null;

  return (
    <div className="overflow-hidden border-y border-border/70 py-5" dir="ltr">
      <div className="flex w-max animate-marquee gap-3">
        {[...list, ...list].map((item, i) => (
          <span
            key={`${item.id}-${i}`}
            className="flex items-center gap-2 whitespace-nowrap rounded-[3px] border border-border/70 bg-card/40 px-5 py-3 text-sm"
          >
            {item.name}
            <span className="text-[9px] text-muted-foreground">{STACK_CATEGORY_FA[item.category] || item.category}</span>
          </span>
        ))}
      </div>
    </div>
  );
}