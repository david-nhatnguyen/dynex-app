import fs from "node:fs";
import path from "node:path";
import { applyCustomerFooter, applyCustomerHeader, applyCustomerHero, applyCustomerProcess, applyCustomerServices, applyDetailBanner } from "./apply-customer-hero";
import { dynexLangScript } from "./dynex-lang";
import { services } from "@/content/dynex";
import { applyDynexCopy, dynexText } from "./apply-dynex-copy";
import { applyDynexLogo } from "./apply-dynex-logo";
import { customerHeroCss } from "./customer-hero-css";
import { dynexBrandColorsCss } from "./dynex-brand-colors";
import { applyCustomerAbout } from "./apply-customer-about";
import { applyCustomerServicesPage } from "./apply-customer-services-page";
import { applyCustomerContact } from "./apply-customer-contact";
import { dynexHashScrollScript } from "./dynex-hash-scroll";
import {
  applyAboutSection,
  applyHomeQualityMottoContact,
  applyProductsHead,
} from "./apply-home-sections";
import { applyPlantGallery } from "./apply-plant-gallery";
import { applySpecialistCategories } from "./apply-specialist-categories";
import { applyVietnamese } from "./apply-vietnamese";
import { clearImageOverlayText, stripTrustpilot } from "./clear-image-overlay";
import { hydrateLazyAssets } from "./hydrate-lazy-assets";

export type PageScript = {
  id: string;
  src?: string;
  code?: string;
  type?: string;
};

export function runsAsJavaScript(type: string | undefined) {
  if (!type) return true;
  const value = type.trim().toLowerCase();
  return (
    value === "text/javascript" ||
    value === "application/javascript" ||
    value === "application/ecmascript" ||
    value === "text/ecmascript" ||
    value === "module"
  );
}

export type PageDocument = {
  styles: string;
  body: string;
  scripts: PageScript[];
  title: string;
  description: string;
  languages: Record<string, string>;
};

const siteDir = path.join(process.cwd(), "site");

function altFromUrl(url: string) {
  const file = decodeURIComponent(url.split("/").pop() || "")
    .split("?")[0]
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[._-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return file || "Protolabs Network manufacturing";
}

function ensureImageAlts(html: string) {
  return html.replace(/<img\b([^>]*?)\/?>/gi, (tag) => {
    if (/\balt\s*=/i.test(tag)) return tag;
    const source = tag.match(/\b(?:data-src|src)\s*=\s*["']([^"']+)["']/i)?.[1] || "";
    const alt = altFromUrl(source).replace(/"/g, "&quot;");
    return tag.replace(/<img\b/i, `<img alt="${alt}"`);
  });
}

function extractScripts(html: string) {
  const scripts: PageScript[] = [];
  let index = 0;
  const cleaned = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_full, attrs: string, code: string) => {
    const src = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
    const type = attrs.match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1];
    if (
      src?.includes("polyfill.io") ||
      src?.includes("sentry") ||
      src?.includes("googletagmanager") ||
      src?.includes("optimizely") ||
      src?.includes("widget.trustpilot.com") ||
      /gtag\(|googletagmanager|Sentry\.init|optimizely/i.test(code)
    ) {
      return "";
    }
    index += 1;
    if (src) {
      scripts.push({ id: `src-${index}`, src, type });
      return "";
    }
    if (code.trim()) scripts.push({ id: `inline-${index}`, code, type });
    return "";
  });
  return { html: cleaned, scripts };
}

function decodeEntities(value: string) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function metaContent(html: string, name: string) {
  const pattern = new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]+content=["']([^"']*)["']`, "i");
  const alt = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:name|property)=["']${name}["']`, "i");
  return html.match(pattern)?.[1] || html.match(alt)?.[1] || "";
}

function serviceForFile(filePath: string) {
  const rel = path.relative(siteDir, path.resolve(filePath)).split(path.sep).join("/");
  const slug = rel.match(/^services\/([^/]+)\/index\.html$/)?.[1];
  if (!slug) return null;
  return services.find((item) => item.slug === slug) ?? null;
}

export function pageFile(slug: string[]) {
  if (slug.length === 0) return path.join(siteDir, "index.html");
  return path.join(siteDir, ...slug, "index.html");
}

export function listPageSlugs() {
  const slugs: string[][] = [];
  const walk = (dir: string, parts: string[]) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (entry.name === "cdn" || entry.name === "images" || entry.name === "fonts" || entry.name === "js" || entry.name === "scss") {
        continue;
      }
      const next = [...parts, entry.name];
      if (fs.existsSync(path.join(dir, entry.name, "index.html"))) slugs.push(next);
      walk(path.join(dir, entry.name), next);
    }
  };
  if (fs.existsSync(siteDir)) walk(siteDir, []);
  return slugs;
}

export function loadDocument(filePath: string): PageDocument {
  const raw = fs.readFileSync(filePath, "utf8");
  const { html, scripts } = extractScripts(raw);
  const head = html.slice(0, html.search(/<\/head>/i));
  const styles = [...head.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)].map((match) => match[0]).join("\n");
  const body = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? "";
  const rawTitle = decodeEntities(head.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").replace(/\s+/g, " ").trim();
  const rawDescription = decodeEntities(metaContent(head, "description")).replace(/\s+/g, " ").trim();
  const service = serviceForFile(filePath);
  const title = service ? `${service.en.name} | DYNEX` : (dynexText(rawTitle) ?? rawTitle);
  const description = service ? service.en.summary : (dynexText(rawDescription) ?? rawDescription);
  const languages: Record<string, string> = {};
  for (const match of head.matchAll(/<link[^>]+rel=["']alternate["'][^>]*>/gi)) {
    const tag = match[0];
    const lang = tag.match(/hreflang=["']([^"']+)["']/i)?.[1];
    const href = tag.match(/href=["']([^"']+)["']/i)?.[1];
    if (!lang || !href || href.startsWith("http")) continue;
    languages[lang] = href.startsWith("/") ? href : `/${href}`;
  }

  const isHome = path.resolve(filePath) === path.resolve(pageFile([]));
  const isAbout = path.resolve(filePath) === path.resolve(pageFile(["about"]));
  const isServices = path.resolve(filePath) === path.resolve(pageFile(["services"]));
  const isContact = path.resolve(filePath) === path.resolve(pageFile(["contact"]));
  const shelled = stripTrustpilot(clearImageOverlayText(applyDynexLogo(applyDynexCopy(ensureImageAlts(hydrateLazyAssets(body))))));
  const headed = applyCustomerHeader(shelled);
  const framed = isHome
    ? applyCustomerProcess(applyCustomerServices(applyCustomerHero(headed)))
    : isAbout || isServices || isContact
      ? headed
      : applyDetailBanner(headed);
  const withPage = isHome
    ? applyHomeQualityMottoContact(
        applyProductsHead(applySpecialistCategories(applyAboutSection(applyPlantGallery(framed)))),
      )
    : isAbout
      ? applyCustomerAbout(framed)
      : isServices
        ? applyCustomerServicesPage(framed)
        : isContact
          ? applyCustomerContact(framed)
          : framed;
  const nextBody = applyVietnamese(applyCustomerFooter(withPage));
  const pageScripts = scripts.filter((script) => !script.src?.includes("hero-toggle.js"));

  return {
    styles: styles + dynexBrandColorsCss() + customerHeroCss(),
    body: nextBody,
    scripts: [
      ...pageScripts,
      { id: "dynex-lang", code: dynexLangScript() },
      { id: "dynex-hash-scroll", code: dynexHashScrollScript() },
    ],
    title,
    description,
    languages,
  };
}

export function loadHomepage() {
  return loadDocument(pageFile([]));
}
