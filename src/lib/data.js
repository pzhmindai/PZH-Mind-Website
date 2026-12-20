const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export const faNum = (value) => String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);

export const faPad = (n) => faNum(String(n).padStart(2, "0"));

export const toList = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [value];
    } catch {
      return [value];
    }
  }
  return [];
};

export const groupBy = (items, keyFn) =>
  (items || []).reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] = acc[key] || []).push(item);
    return acc;
  }, {});