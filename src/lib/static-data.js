export const SERVICES = [
  { id: "s01", title: "طراحی و توسعه وب‌سایت", category: "Web Development", icon: "globe", description: "وب‌سایت‌های سریع، واکنش‌گرا و قابل توسعه برای معرفی و رشد کسب‌وکار.", tools: ["React", "Vite", "Tailwind CSS"], order: 1 },
  { id: "s02", title: "فروشگاه آنلاین", category: "Web Development", icon: "shopping-cart", description: "فروشگاه آنلاین با ساختار محصول، سبد خرید و مسیر سفارش روشن.", tools: ["React", "API", "Cloudflare"], order: 2 },
  { id: "s03", title: "وب‌اپلیکیشن اختصاصی", category: "Web Development", icon: "app-window", description: "پنل‌ها و ابزارهای تحت وب متناسب با فرایندهای واقعی کسب‌وکار.", tools: ["React", "Node.js", "Database"], order: 3 },
  { id: "s04", title: "ایجنت هوش مصنوعی", category: "AI Solutions", icon: "bot", description: "دستیارهای هوشمند برای پاسخ‌گویی، تحقیق، تولید خروجی و اجرای وظایف مشخص.", tools: ["LLM", "API", "Knowledge Base"], order: 4 },
  { id: "s05", title: "چت‌بات و دستیار مشتری", category: "AI Solutions", icon: "messages-square", description: "پاسخ‌گویی ساختاریافته به پرسش‌های مشتریان در وب‌سایت و کانال‌های پیام‌رسان.", tools: ["AI Models", "CRM APIs"], order: 5 },
  { id: "s06", title: "اتصال هوش مصنوعی به سیستم‌ها", category: "AI Solutions", icon: "brain-circuit", description: "افزودن قابلیت‌های هوشمند به نرم‌افزارها و گردش‌کارهای موجود.", tools: ["LLM", "REST API"], order: 6 },
  { id: "s07", title: "اتوماسیون گردش‌کار", category: "Automation", icon: "workflow", description: "حذف کارهای تکراری و ساخت گردش‌کارهای قابل پایش و قابل توسعه.", tools: ["n8n", "Webhooks", "API"], order: 7 },
  { id: "s08", title: "یکپارچه‌سازی API", category: "Automation", icon: "plug", description: "اتصال وب‌سایت، CRM، فرم‌ها، پیام‌رسان‌ها و سرویس‌های کسب‌وکار.", tools: ["REST API", "Webhooks"], order: 8 },
  { id: "s09", title: "اتوماسیون فروش و پیگیری", category: "Automation", icon: "repeat", description: "ثبت سرنخ، دسته‌بندی درخواست‌ها و پیگیری مرحله‌ای مشتریان.", tools: ["CRM", "Automation"], order: 9 },
  { id: "s10", title: "سئو و بهینه‌سازی فنی", category: "Digital Growth", icon: "search", description: "ساختار فنی، محتوایی و تجربه کاربری برای دیده‌شدن بهتر در جست‌وجو.", tools: ["Technical SEO", "Analytics"], order: 10 },
  { id: "s11", title: "بهینه‌سازی برای جست‌وجوی هوش مصنوعی", category: "Digital Growth", icon: "scan-search", description: "آماده‌سازی محتوا و ساختار سایت برای پاسخ‌های موتورهای جست‌وجوی هوشمند.", tools: ["GEO", "Structured Data"], order: 11 },
  { id: "s12", title: "تحلیل و بهبود عملکرد", category: "Digital Growth", icon: "chart-no-axes-combined", description: "اندازه‌گیری رفتار کاربران و شناسایی فرصت‌های بهبود تجربه و تبدیل.", tools: ["Analytics", "A/B Test"], order: 12 },
  { id: "s13", title: "تولید محتوای هوشمند", category: "AI Content & Creative", icon: "sparkles", description: "طراحی فرایند تولید و بازبینی محتوای متنی و بصری با کمک هوش مصنوعی.", tools: ["AI Copy", "AI Models"], order: 13 },
  { id: "s14", title: "تصویر و ویدئوی خلاقانه", category: "AI Content & Creative", icon: "image", description: "تولید دارایی‌های بصری و ویدئویی متناسب با هویت و هدف برند.", tools: ["AI Images", "Video"], order: 14 },
  { id: "s15", title: "راهبری خلاق و کمپین", category: "AI Content & Creative", icon: "clapperboard", description: "تبدیل ایده و پیام برند به محتوای منسجم برای کانال‌های دیجیتال.", tools: ["Creative Direction", "Content"], order: 15 },
  { id: "s16", title: "طراحی لوگو و هویت بصری", category: "Branding", icon: "palette", description: "ساخت هویت بصری منسجم و قابل استفاده در وب، شبکه‌های اجتماعی و محصولات.", tools: ["Logo Design", "Visual Identity"], order: 16 },
  { id: "s17", title: "سیستم برند", category: "Branding", icon: "layers", description: "تعریف رنگ، تایپوگرافی، قواعد بصری و اجزای کاربردی برند.", tools: ["Brand System", "Color & Type"], order: 17 }
];

export const PROJECTS = [
  { id: "p01", title: "PZH Mind", brand: "PZH MIND", slug: "pzh-mind", tagline: "استودیوی دیجیتال هوشمند؛ از ایده تا محصول، هوش مصنوعی و اتوماسیون.", status: "In Development", featured: true, order: 1, categories: ["Websites", "AI", "Automation", "Branding"], overview: "PZH Mind یک استودیوی دیجیتال مستقل با تمرکز بر ساخت وب‌سایت، محصولات هوشمند و سیستم‌های اتوماسیون است.", objective: "ساخت یک خانه دیجیتال روشن و قابل توسعه برای معرفی خدمات و پروژه‌های استودیو.", challenge: "یکپارچه‌کردن هویت برند، خدمات متنوع و مسیر ارتباط با مشتری در یک تجربه منسجم.", solution: "طراحی ساختار چندبخشی با مسیرهای روشن برای خدمات، نمونه‌کارها و شروع پروژه.", result: "پایگاه اصلی معرفی و توسعه خدمات دیجیتال PZH Mind.", features: ["معرفی استودیو", "خدمات دیجیتال", "نمونه‌کارها", "فرم شروع پروژه"], deliverables: ["وب‌سایت چندصفحه‌ای", "هویت بصری دیجیتال", "ساختار توسعه‌پذیر"], technologies: ["React", "Vite", "Cloudflare Pages"] },
  { id: "p02", title: "Burgerism", brand: "BURGERISM", slug: "burgerism", tagline: "تجربه سفارش آنلاین برای یک برند رستورانی.", status: "In Development", featured: true, order: 2, categories: ["E-commerce", "Websites", "Branding"], overview: "Burgerism یک پروژه فروشگاهی برای نمایش منو و تجربه سفارش آنلاین غذا است.", objective: "ساخت مسیر ساده برای مرور محصولات و ثبت سفارش.", challenge: "ترکیب هویت برند رستورانی با تجربه خرید سریع و قابل فهم.", solution: "ساختار فروشگاهی شامل دسته‌بندی منو، کارت محصول، سبد خرید و بخش مدیریت.", result: "نمونه اولیه فروشگاه آنلاین برای توسعه و ارزیابی تجربه سفارش.", features: ["منوی دسته‌بندی‌شده", "سبد خرید", "مسیر تسویه", "پنل مدیریت"], deliverables: ["فروشگاه آنلاین", "رابط سفارش", "ساختار مدیریت"], technologies: ["React", "E-commerce", "API"] },
  { id: "p03", title: "Meridian", brand: "MERIDIAN", slug: "meridian", tagline: "هویت برند و تجربه دیجیتال مینیمال.", status: "In Development", featured: true, order: 3, categories: ["Branding", "Websites"], overview: "Meridian یک پروژه هویت برند با زبان بصری مینیمال و کاربرد دیجیتال است.", objective: "ایجاد هویتی منسجم و قابل توسعه در نقاط تماس برند.", challenge: "حفظ سادگی و تمایز در لوگو، تایپوگرافی و رابط دیجیتال.", solution: "تعریف جهت بصری و اجزای اصلی هویت برند برای استفاده در وب و رسانه‌ها.", result: "پایه هویت بصری و ارائه دیجیتال برند Meridian.", features: ["جهت بصری", "لوگو و تایپوگرافی", "کاربرد دیجیتال"], deliverables: ["هویت بصری", "راهنمای کاربرد", "طرح دیجیتال"], technologies: ["Brand Design", "Web Design"] },
  { id: "p04", title: "Sushi Show", brand: "SUSHI SHOW", slug: "sushi-show", tagline: "برنامه گفت‌وگومحور سرگرم‌کننده با شخصیت‌های حیوانی ساخته‌شده با هوش مصنوعی.", status: "In Development", featured: true, order: 4, categories: ["AI", "AI Agents", "AI"], overview: "Sushi Show یک قالب برنامه ویدئویی با میزبان اصلی سوشی، یک بردر کولی سیاه‌وسفید، و فضای استودیویی پشت‌بامی است.", objective: "ساخت یک قالب محتوایی قابل تکرار برای ویدئوهای انگلیسی و سپس فارسی.", challenge: "ثبات شخصیت، لوکیشن، هویت بصری و هماهنگی صدا و تصویر در قسمت‌های مختلف.", solution: "تعریف شخصیت میزبان، استودیوی ثابت و ساختار سناریوی اپیزودیک.", result: "چارچوب خلاق و تولیدی برای توسعه برنامه.", features: ["شخصیت میزبان ثابت", "استودیوی پشت‌بامی", "سناریوی اپیزودیک"], deliverables: ["هویت برنامه", "طراحی استودیو", "قالب سناریو"], technologies: ["AI Video", "AI Voice", "Creative Workflow"] }
];

export const STACK_ITEMS = [
  { id: "t01", name: "React", category: "Frontend", order: 1 },
  { id: "t02", name: "Vite", category: "Frontend", order: 2 },
  { id: "t03", name: "Tailwind CSS", category: "Frontend", order: 3 },
  { id: "t04", name: "Node.js", category: "Backend", order: 4 },
  { id: "t05", name: "Python", category: "Backend", order: 5 },
  { id: "t06", name: "REST API", category: "Integration", order: 6 },
  { id: "t07", name: "Webhooks", category: "Integration", order: 7 },
  { id: "t08", name: "n8n", category: "Automation", order: 8 },
  { id: "t09", name: "OpenAI", category: "AI", order: 9 },
  { id: "t10", name: "Ollama", category: "AI", order: 10 },
  { id: "t11", name: "LLM Agents", category: "AI", order: 11 },
  { id: "t12", name: "Cloudflare", category: "Data", order: 12 },
  { id: "t13", name: "GitHub", category: "Data", order: 13 }
];

export const RESUME_ENTRIES = [
  { id: "c01", title: "Elements of AI", type: "certification", organization: "University of Helsinki", period: "1405", image_url: "https://media.base44.com/images/public/6ac0f7aca731a490428ef466/3f162f7d9_grok_1791307402692.jpg", order: 1 },
  { id: "c02", title: "Claude 101", type: "certification", organization: "Anthropic", period: "1405", description: "Certificate of Completion", image_url: "https://media.base44.com/images/public/6ac0f7aca731a490428ef466/49291b1a5_Screenshot_20261004_003812_OneDrive.jpg", image_crop: "0.0345,0.3428,0.9302,0.3129", order: 2 },
  { id: "c03", title: "Claude Code 101", type: "certification", organization: "Anthropic", period: "1405", description: "Certificate of Completion", image_url: "https://media.base44.com/images/public/6ac0f7aca731a490428ef466/971f1b01f_Screenshot_20261004_003824_OneDrive.jpg", image_crop: "0.0345,0.3428,0.9302,0.3129", order: 3 },
  { id: "c04", title: "Introduction to Artificial Intelligence", type: "certification", organization: "IBM SkillsBuild", period: "شهریور ۱۴۰۵", description: "ALM-COURSE_4058918 · 1 hr 15 mins", image_url: "https://media.base44.com/images/public/6ac0f7aca731a490428ef466/498399328_Screenshot_20260830_161211_Chrome.jpg", order: 4 },
  { id: "r01", title: "توسعه کسب‌وکار و فروش", type: "focus", description: "طراحی مسیر جذب مشتری، توسعه کانال‌های فروش و تبدیل نیاز کسب‌وکار به پروژه اجرایی.", order: 1 },
  { id: "r02", title: "مدیریت برند و پروژه", type: "focus", description: "هماهنگی هویت برند، برنامه‌ریزی پروژه و مدیریت تحویل خروجی‌های دیجیتال.", order: 2 },
  { id: "r03", title: "محصولات دیجیتال و وب", type: "focus", description: "طراحی و توسعه وب‌سایت‌ها، فروشگاه‌های آنلاین و ابزارهای دیجیتال.", order: 3 },
  { id: "r04", title: "هوش مصنوعی و اتوماسیون", type: "focus", description: "طراحی گردش‌کارهای هوشمند، اتصال API و استفاده عملی از مدل‌های هوش مصنوعی.", order: 4 }
];

export const SKILLS = [
  { id: "k01", name: "توسعه کسب‌وکار", group: "Business", order: 1 },
  { id: "k02", name: "فروش و جذب مشتری", group: "Business", order: 2 },
  { id: "k03", name: "مدیریت برند", group: "Brand", order: 3 },
  { id: "k04", name: "مدیریت پروژه", group: "Business", order: 4 },
  { id: "k05", name: "محصولات دیجیتال", group: "Engineering", order: 5 },
  { id: "k06", name: "طراحی وب", group: "Engineering", order: 6 },
  { id: "k07", name: "هوش مصنوعی کاربردی", group: "AI", order: 7 },
  { id: "k08", name: "طراحی ایجنت", group: "AI", order: 8 },
  { id: "k09", name: "اتوماسیون و API", group: "Engineering", order: 9 },
  { id: "k10", name: "استراتژی محتوا", group: "Brand", order: 10 }
];

export const SITE_SETTINGS = [{ id: "site", studio_name: "PZH Mind", tagline: "استودیوی دیجیتال هوشمند", location: "تهران، ایران" }];
