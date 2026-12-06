import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { brandTriad, homepageSections, products, quoteFields, services, theme } from "./dynex";
import { loadDocument, pageFile } from "../lib/markup";
import { CORE_BARE_PATHS, navLabels, resolveDynexPage } from "./resolve-page";

const serviceOrder = services.map((item) => item.slug);
assert.deepEqual(serviceOrder, ["sourcing-qa", "logistics", "product-design", "oem-odm"]);

const productOrder = products.map((item) => item.slug);
assert.deepEqual(productOrder, [
  "lawn-garden",
  "towing",
  "cargo-management",
  "plastic-injection-molding",
  "tool-design",
]);

assert.deepEqual(navLabels("en"), ["About", "Services", "Contact"]);
assert.deepEqual(navLabels("vi"), ["Giới thiệu", "Dịch vụ", "Liên hệ"]);

assert.equal(resolveDynexPage([])?.kind, "home");
assert.equal(resolveDynexPage(["about"])?.kind, "about");
assert.equal(resolveDynexPage(["services"])?.kind, "services");
assert.equal(resolveDynexPage(["contact"])?.kind, "contact");
assert.equal(resolveDynexPage(["thank-you"])?.kind, "thankyou");
assert.equal(resolveDynexPage(["thankyou"])?.kind, "thankyou");
assert.equal(resolveDynexPage(["thankyou"])?.bare.join("/"), "thank-you");

assert.equal(resolveDynexPage(["services", "oem-odm"])?.kind, "services");
assert.equal(resolveDynexPage(["services", "sourcing-qa"])?.bare.join("/"), "services/sourcing-qa");
assert.equal(resolveDynexPage(["services", "logistics"])?.bare.join("/"), "services/logistics");
assert.equal(resolveDynexPage(["services", "product-design"])?.bare.join("/"), "services/product-design");
assert.equal(resolveDynexPage(["services", "not-a-service"]), null);
assert.equal(resolveDynexPage(["products", "towing"]), null);
assert.equal(resolveDynexPage(["careers"]), null);
assert.equal(resolveDynexPage(["cnc-machining", "missouri", "st-louis"]), null);
assert.equal(resolveDynexPage(["partner-network"])?.kind, "partner");
assert.equal(resolveDynexPage(["partner-network"])?.bare.join("/"), "partner-network");
assert.equal(resolveDynexPage(["blog"]), null);
assert.equal(resolveDynexPage(["not-a-real-page"]), null);

assert.deepEqual(
  CORE_BARE_PATHS.map((parts) => parts.join("/") || "home"),
  [
    "home",
    "about",
    "services",
    "services/sourcing-qa",
    "services/logistics",
    "services/product-design",
    "services/oem-odm",
    "contact",
    "thank-you",
    "partner-network",
  ],
);

assert.equal(services[0].order < services[1].order && products[3].order === 4, true);
assert.deepEqual(homepageSections, ["header", "hero", "services", "how-we-work", "products", "why", "motto", "quote", "footer"]);
assert.deepEqual(quoteFields, ["fullName", "company", "email", "category", "quantity", "targetPrice", "drawing", "details"]);
assert.equal(theme.navy, "#0e1b2c");
assert.equal(theme.navy2, "#17293f");
assert.equal(theme.orange, "#f26b1d");
assert.equal(theme.orange2, "#f58a4b");
assert.equal(theme.blue, "#2f80c8");
assert.equal(theme.blue2, "#1f5f99");
assert.equal(theme.bg, "#f6f5f1");
assert.equal(theme.bg2, "#eceae3");
assert.equal(theme.ink2, "#46505e");
assert.equal(theme.muted, "#5e6877");
assert.equal(theme.line, "#dcd9d0");
assert.equal(theme.rust, "#b8480c");
assert.equal(theme.cream, theme.bg);
assert.equal(theme.photo, theme.bg2);
assert.deepEqual(brandTriad, { orange: "#f26b1d", blue: "#2f80c8", black: "#0e1b2c" });

const site = path.join(process.cwd(), "site");
for (const rel of [
  "index.html",
  "about/index.html",
  "contact/index.html",
  "services/index.html",
  "services/sourcing-qa/index.html",
  "services/logistics/index.html",
  "services/product-design/index.html",
  "services/oem-odm/index.html",
  "thank-you/index.html",
  "partner-network/index.html",
]) {
  assert.equal(fs.existsSync(path.join(site, rel)), true, `missing site/${rel}`);
}

const partner = loadDocument(pageFile(["partner-network"]));
assert.match(partner.body, /<header class="dynex-site"/);
assert.match(partner.body, /<section class="dynex-hero"/);
assert.match(partner.body, /Managing our global network of suppliers/);
assert.equal(/<header\b[^>]*\bh3d-navbar/.test(partner.body), false);
assert.match(partner.styles, /id="dynex-brand-colors"/);
assert.equal(/protolabs|hubs/i.test(partner.title), false);
assert.equal(/class="u-anchor-overlay"[^>]*>\s*[^<\s]/.test(partner.body), false);

console.log("dynex resolve ok");
