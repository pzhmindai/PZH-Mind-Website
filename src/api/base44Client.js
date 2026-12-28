import { SERVICES, PROJECTS, STACK_ITEMS, RESUME_ENTRIES, SKILLS, SITE_SETTINGS } from "@/lib/static-data";

function createEntity(records) {
  return {
    async filter(query = {}, options = {}) {
      let items = [...records];
      for (const [key, value] of Object.entries(query || {})) {
        if (key === "categories") {
          items = items.filter((item) => Array.isArray(item.categories) && item.categories.includes(value));
        } else {
          items = items.filter((item) => item[key] === value);
        }
      }
      if (options.sort) {
        const direction = String(options.sort).startsWith("-") ? -1 : 1;
        const field = String(options.sort).replace(/^-/, "");
        items.sort((a, b) => {
          const av = a[field] ?? 0;
          const bv = b[field] ?? 0;
          return (av > bv ? 1 : av < bv ? -1 : 0) * direction;
        });
      }
      if (Number.isFinite(options.limit)) items = items.slice(0, options.limit);
      return { items };
    }
  };
}

export const base44 = {
  app: {
    async getPublicSettings() {
      return { id: "pzh-mind", public_settings: {} };
    }
  },
  auth: {
    async me() {
      const error = new Error("Authentication is not enabled on this public website.");
      error.status = 401;
      throw error;
    },
    logout() {},
    redirectToLogin() {}
  },
  entities: {
    Service: createEntity(SERVICES),
    Project: createEntity(PROJECTS),
    StackItem: createEntity(STACK_ITEMS),
    ResumeEntry: createEntity(RESUME_ENTRIES),
    Skill: createEntity(SKILLS),
    SiteSettings: createEntity(SITE_SETTINGS),
    ContactMessage: {
      async create(form) {
        const subject = encodeURIComponent("درخواست پروژه جدید از وب‌سایت PZH Mind");
        const body = encodeURIComponent([
          "درخواست جدید از وب‌سایت PZH Mind",
          "",
          "نام: " + (form.name || ""),
          "شرکت: " + (form.company || ""),
          "ایمیل: " + (form.email || ""),
          "تلفن: " + (form.phone || ""),
          "نوع پروژه: " + (form.project_type || ""),
          "بودجه: " + (form.budget || ""),
          "",
          "توضیحات:",
          form.message || ""
        ].join("\n"));
        if (typeof window !== "undefined") {
          window.location.href = "mailto:pzhmind@gmail.com?subject=" + subject + "&body=" + body;
        }
        return { openedEmailDraft: true };
      }
    }
  }
};
