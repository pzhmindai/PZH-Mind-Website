import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu, X, MapPin } from "lucide-react";
import OpeningFlash from "@/components/OpeningFlash";
import BrandLogo from "@/components/BrandLogo";
import { GOLDEN_LOGO_URL } from "@/lib/brand";
import { WRAP } from "@/lib/ui";

const NAV = [
  { to: "/", label: "خانه" },
  { to: "/services", label: "خدمات" },
  { to: "/projects", label: "نمونه‌کارها" },
  { to: "/about", label: "درباره ما" },
  { to: "/resume", label: "رزومه" }
];

const desktopLink = ({ isActive }) =>
  `relative py-2 text-[13px] transition-colors ${
    isActive
      ? "text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-primary"
      : "text-muted-foreground hover:text-foreground"
  }`;

const mobileLink = ({ isActive }) =>
  `px-3 py-3 text-sm border-b border-border/70 ${isActive ? "text-primary" : "text-muted-foreground"}`;

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <OpeningFlash />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors ${
          scrolled || open
            ? "bg-background/90 backdrop-blur border-b border-border/70"
            : "bg-gradient-to-b from-background/80 to-transparent"
        }`}
      >
        <div className={`${WRAP} flex h-[72px] items-center justify-between gap-4`}>
          <Link to="/" aria-label="PZH Mind">
            <BrandLogo />
          </Link>
          <nav className="hidden md:flex items-center gap-9">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} className={desktopLink}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex h-10 items-center rounded-[3px] border border-primary/60 bg-transparent px-4 text-xs text-primary transition-colors hover:bg-primary/10"
            >
              شروع یک پروژه
            </Link>
            <button
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-[3px] border border-border text-foreground"
              onClick={() => setOpen(!open)}
              aria-label="منو"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className={`${WRAP} md:hidden flex flex-col pb-4`}>
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setOpen(false)} className={mobileLink}>
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex h-11 items-center justify-center rounded-[3px] border border-primary/60 bg-transparent text-sm text-primary"
            >
              شروع یک پروژه
            </Link>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border/70">
        <div className={`${WRAP} grid gap-10 py-14 md:grid-cols-3`}>
          <div>
            <BrandLogo />
            <p className="mt-5 max-w-sm text-sm leading-[1.9] text-muted-foreground">
              استودیوی دیجیتال مبتنی بر هوش مصنوعی؛ از ایده تا وب‌سایت، ایجنت هوش مصنوعی و سیستم‌های اتوماسیون.
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> تهران، ایران
            </p>
          </div>

          <div>
            <p className="mb-5 text-[11px] font-medium text-foreground">دسترسی سریع</p>
            <ul className="space-y-3 text-sm">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-muted-foreground transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-[11px] font-medium text-foreground">راه‌های ارتباطی</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/contact" className="text-primary hover:opacity-70">شروع یک پروژه ←</Link>
              </li>
              <li className="leading-[1.9]">برای سفارش طراحی وب‌سایت، اتوماسیون و راهکارهای هوش مصنوعی با ما در تماس باشید.</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/70">
          <div className={`${WRAP} flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted-foreground md:flex-row`}>
            <div className="flex items-center gap-3">
              <img src={GOLDEN_LOGO_URL} alt="PZH Mind" className="h-8 w-auto object-contain" loading="lazy" decoding="async" />
              <p>© ۲۰۲۶ PZH Mind — تمامی حقوق محفوظ است.</p>
            </div>
            <p>استودیوی دیجیتال هوشمند</p>
          </div>
        </div>
      </footer>
    </div>
  );
}