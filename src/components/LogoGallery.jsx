import { Image } from "@/components/ui/image";
import SectionHeading from "@/components/SectionHeading";
import { LOGO_GALLERY, LOGO_BACKDROP } from "@/lib/logos";
import { WRAP } from "@/lib/ui";

export default function LogoGallery() {
  return (
    <section className="relative overflow-hidden border-t border-border/70 py-20">
      {/* سایه نشان‌ها در پس‌زمینه بخش */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-12 inset-x-0 grid grid-cols-2 gap-6 opacity-[0.08] blur-[3px] sm:grid-cols-3">
          {LOGO_BACKDROP.map((src, i) => (
            <Image key={i} src={src} alt="" fittingType="fill" className="h-56 w-full sm:h-72" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/75 to-background" />
      </div>

      <div className={`${WRAP} relative`}>
        <SectionHeading
          eyebrow="نشان‌های برند"
          title="طراحی‌ها و نسخه‌های نشان برند"
          description="مجموعه کامل نشان‌ها؛ از نشان رسمی و نسخه‌های طلایی تا طراحی‌های مفهومی و نشان پروژه‌ها."
        />

        <div className="space-y-14">
          {LOGO_GALLERY.map((group) => (
            <div key={group.title}>
              <p className="text-[11px] font-medium text-primary">{group.title}</p>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {group.items.map((l) => (
                  <figure key={l.url + l.note} className="img-shadow overflow-hidden border border-border/70 bg-card/60">
                    <div className="aspect-square">
                      <Image src={l.url} alt={l.note} fittingType="fill" className="h-full w-full object-cover" />
                    </div>
                    <figcaption className="border-t border-border/70 px-3 py-2.5 text-[11px] leading-5 text-muted-foreground">
                      {l.note}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}