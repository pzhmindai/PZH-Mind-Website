import { useEffect, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";
import { Image } from "@/components/ui/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import PageHeader from "@/components/PageHeader";
import { PROJECT_TYPES, BUDGET_RANGES, CONTACT_STEPS } from "@/lib/studio";
import { BACKGROUND_URL } from "@/lib/brand";
import { WRAP } from "@/lib/ui";

const FIELD =
  "h-11 w-full rounded-[3px] border border-input bg-card/60 px-3 text-sm placeholder:text-muted-foreground/50 focus:border-primary/60 focus:outline-none focus-visible:ring-0";
const LABEL = "text-xs text-muted-foreground";
const EMPTY = { name: "", company: "", email: "", phone: "", project_type: "", budget: "", message: "" };

export default function Contact() {
  const { toast } = useToast();
  const [settings, setSettings] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    base44.entities.SiteSettings.filter({}, { limit: 1 }).then((r) => setSettings(r.items[0]));
  }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await base44.entities.ContactMessage.create(form);
      toast({ title: "پیش‌نویس ایمیل آماده شد", description: "پیش‌نویس در برنامه ایمیل شما باز شد؛ برای ارسال، آن را تأیید کنید." });
      setForm(EMPTY);
    } catch (err) {
      toast({ title: "آماده‌سازی ایمیل درخواست ناموفق بود", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="تماس"
        title="پروژه‌تان را شروع کنیم."
        description="فرم زیر را تکمیل کنید؛ برنامه ایمیل شما با جزئیات درخواست باز می‌شود تا پس از بررسی آن را ارسال کنید."
        stats={[
          { label: "موقعیت", value: "تهران، ایران" },
          { label: "پاسخ‌گویی", value: "از طریق ایمیل" }
        ]}
      />

      <div className={`${WRAP} grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr]`}>
        <form onSubmit={onSubmit} className="space-y-5 border border-border/70 bg-card/40 p-6 sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className={LABEL}>نام و نام خانوادگی <span className="text-primary">*</span></Label>
              <Input id="name" required value={form.name} onChange={set("name")} placeholder="نام شما" className={FIELD} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company" className={LABEL}>نام شرکت</Label>
              <Input id="company" value={form.company} onChange={set("company")} placeholder="شرکت / برند" className={FIELD} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className={LABEL}>ایمیل <span className="text-primary">*</span></Label>
              <Input id="email" type="email" required dir="ltr" value={form.email} onChange={set("email")} placeholder="name@company.com" className={`${FIELD} font-mono text-xs`} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className={LABEL}>شماره تماس</Label>
              <Input id="phone" dir="ltr" value={form.phone} onChange={set("phone")} placeholder="+98 ..." className={`${FIELD} font-mono text-xs`} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project_type" className={LABEL}>نوع پروژه</Label>
              <select id="project_type" value={form.project_type} onChange={set("project_type")} className={FIELD}>
                <option value="">انتخاب کنید</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget" className={LABEL}>بودجه</Label>
              <select id="budget" value={form.budget} onChange={set("budget")} className={FIELD}>
                <option value="">انتخاب کنید</option>
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" className={LABEL}>توضیح پروژه <span className="text-primary">*</span></Label>
            <Textarea
              id="message"
              required
              rows={6}
              value={form.message}
              onChange={set("message")}
              placeholder="هدف پروژه، مخاطب و خروجی مورد انتظار را کوتاه توضیح دهید."
              className="rounded-[3px] border-input bg-card/60 text-sm focus-visible:ring-0 focus:border-primary/60"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex h-12 items-center rounded-[3px] bg-primary px-7 text-[13px] font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_34px_-6px_rgba(0,240,255,0.8)] disabled:opacity-60"
          >
            {sending ? "در حال ارسال..." : "ارسال درخواست"}
          </button>
        </form>

        <div className="space-y-6">
          <div className="border border-border/70 bg-card/40 p-6 sm:p-8">
            <p className="mb-6 text-[11px] font-medium text-primary">مراحل بعدی</p>
            <div className="space-y-6">
              {CONTACT_STEPS.map((s) => (
                <div key={s.num} className="flex gap-4">
                  <span className="pt-0.5 font-mono text-xs text-primary" dir="ltr">{s.num}</span>
                  <div>
                    <p className="text-sm font-medium">{s.fa}</p>
                    <p className="mt-1.5 text-sm leading-[1.9] text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border/70 bg-card/40 p-6 sm:p-8">
            <p className="mb-5 text-[11px] font-medium text-primary">راه‌های ارتباطی</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-primary" /> {settings?.location || "تهران، ایران"}
              </li>
              {settings?.contact_email && (
                <li className="flex items-center gap-2.5" dir="ltr"><Mail className="h-4 w-4 text-primary" /> {settings.contact_email}</li>
              )}
              {settings?.contact_phone && (
                <li className="flex items-center gap-2.5" dir="ltr"><Phone className="h-4 w-4 text-primary" /> {settings.contact_phone}</li>
              )}
            </ul>
            <Image src={BACKGROUND_URL} alt="" fittingType="fill" className="img-shadow mt-6 aspect-[4/3] w-full border border-border/70" />
          </div>
        </div>
      </div>
    </div>
  );
}