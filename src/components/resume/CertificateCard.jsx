import { Image } from "@/components/ui/image";

function parseCrop(value) {
  const n = String(value || "").split(",").map(Number);
  return n.length === 4 && n.every(Number.isFinite) ? n : null;
}

function CertImage({ src, alt, crop }) {
  if (!crop) {
    return <Image src={src} alt={alt} fittingType="fit" className="h-full w-full" />;
  }
  const [x, y, w, h] = crop;
  const style = {
    width: `${100 / w}%`,
    height: `${100 / h}%`,
    left: `${(-x / w) * 100}%`,
    top: `${(-y / h) * 100}%`
  };
  return (
    <div className="absolute" style={style}>
      <Image src={src} alt={alt} fittingType="fill" className="h-full w-full" />
    </div>
  );
}

export default function CertificateCard({ cert }) {
  const crop = parseCrop(cert.image_crop);

  return (
    <a
      href={cert.image_url}
      target="_blank"
      rel="noreferrer"
      className="img-shadow group block border border-border/70 bg-card/40 transition-colors hover:border-primary/40"
    >
      <div className="relative aspect-[4/3] bg-black/50">
        <div className="absolute inset-0 p-[4%]">
          <div className="relative h-full w-full overflow-hidden">
            <CertImage src={cert.image_url} alt={cert.title} crop={crop} />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border/70 p-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{cert.title}</p>
          <p className="mono-label mt-1.5 text-muted-foreground"><span dir="ltr">{cert.organization}</span></p>
        </div>
        {cert.period && <span className="shrink-0 font-mono text-xs text-primary" dir="ltr">{cert.period}</span>}
      </div>
    </a>
  );
}