import { company, nav, services, type Locale } from "./dynex";

export type PageKind = "home" | "about" | "services" | "contact" | "thankyou" | "partner";

export type ResolvedPage = {
  locale: Locale;
  kind: PageKind;
  bare: string[];
};

/** Public marketing routes only. Hubs mirror slugs stay 404. */
export const CORE_BARE_PATHS: string[][] = [
  [],
  ["about"],
  ["services"],
  ...services.map((item) => ["services", item.slug]),
  ["contact"],
  ["thank-you"],
  ["partner-network"],
];

const CORE_KEYS = new Set(CORE_BARE_PATHS.map((parts) => parts.join("/")));

export function bareSlug(slug: string[]): { locale: Locale; bare: string[] } {
  if (slug[0] === "vi") return { locale: "vi", bare: slug.slice(1) };
  return { locale: "en", bare: slug };
}

export function resolveDynexPage(slug: string[]): ResolvedPage | null {
  const { locale, bare } = bareSlug(slug);
  const key = bare.join("/");

  if (key === "") return { locale, kind: "home", bare };
  if (key === "about") return { locale, kind: "about", bare };
  if (key === "services") return { locale, kind: "services", bare };
  if (bare[0] === "services" && bare.length === 2 && services.some((item) => item.slug === bare[1])) {
    return { locale, kind: "services", bare };
  }
  if (key === "contact") return { locale, kind: "contact", bare };
  if (key === "thank-you" || key === "thankyou") return { locale, kind: "thankyou", bare: ["thank-you"] };
  if (key === "partner-network") return { locale, kind: "partner", bare };
  return null;
}

export function isCorePage(slug: string[]): boolean {
  return resolveDynexPage(slug) !== null;
}

export function labelFromSlug(bare: string[]): string {
  const last = bare[bare.length - 1] || company.name;
  return decodeURIComponent(last)
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function hrefFor(bare: string[], locale: Locale): string {
  const path = bare.filter(Boolean).join("/");
  if (locale === "vi") return path ? `/vi/${path}/` : "/vi/";
  return path ? `/${path}/` : "/";
}

export function primaryBarePaths(): string[][] {
  return CORE_BARE_PATHS.map((parts) => [...parts]);
}

export function navLabels(locale: Locale): string[] {
  return nav.map((item) => (locale === "vi" ? item.vi : item.en));
}

export function serviceSlugs(): string[] {
  return services.map((item) => item.slug);
}

export function coreKeys(): string[] {
  return [...CORE_KEYS];
}
