export default function SectionHeading({ num, eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      {(eyebrow || num) && (
        <div className="flex items-center gap-3">
          {num && <span className="mono-label text-primary">{num}</span>}
          <span className="h-px w-7 bg-muted-foreground/40" />
          {eyebrow && <span className="text-[11px] text-muted-foreground">{eyebrow}</span>}
        </div>
      )}
      <h2 className="mt-5 text-[1.65rem] font-semibold leading-[1.45] sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-5 text-base leading-[1.9] text-muted-foreground sm:text-[1.0625rem]">{description}</p>
      )}
    </div>
  );
}