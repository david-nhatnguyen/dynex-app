import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { applyCustomerFooter, applyCustomerHeader, applyCustomerHero, customerFooterHtml, customerHeaderHtml, customerHeroHtml, HERO_QC_SRC } from "./apply-customer-hero";
import { customerHeroCss } from "./customer-hero-css";
import { clearImageOverlayText, stripTrustpilot } from "./clear-image-overlay";
import { applyPlantGallery } from "./apply-plant-gallery";
import { loadDocument, pageFile } from "./markup";

const sample = `
<header class="h3d-navbar is-fixed" id="h3d-navbar"><a>old nav</a></header>
<div class="cnc-hero cnc-hero--with-image"><div class="container">old</div></div>
<script src="/hero-toggle.js" defer></script>
<div class="section--background-light">rest</div>
`;

const headed = applyCustomerHeader(sample);
assert.match(headed, /class="dynex-site"/);
assert.match(headed, /How We Work/);
assert.match(headed, /Get a Quote/);
assert.equal(headed.includes("h3d-navbar"), false);

const next = applyCustomerHero(headed);
assert.match(next, /class="dynex-hero"/);
assert.match(next, /Isometric product icons/);
assert.equal(next.includes("QC inspector"), false);
assert.match(next, new RegExp(HERO_QC_SRC.replace(/\./g, "\\.")));
assert.match(next, /Request a Quote/);
assert.equal(next.includes("[Photo:"), false);
assert.equal(next.includes("cnc-hero"), false);
assert.equal(next.includes("hero-toggle.js"), false);
assert.match(next, /section--background-light/);

assert.equal(applyCustomerHero("<div>no hero</div>"), "<div>no hero</div>");
assert.match(customerHeroHtml(), /dynex-hero__ph/);
assert.match(customerHeroHtml(), /48\+/);
assert.match(customerHeroHtml(), /<b>12<\/b>/);
assert.equal(customerHeroHtml().includes("[__]"), false);
assert.match(customerHeroHtml(), /Partner factories/);
assert.match(customerHeroHtml(), /Single point of contact/);
assert.match(customerHeroCss(), /object-fit:contain/);
assert.match(customerHeroCss(), /\.dynex-hero__eyebrow\{[^}]*text-transform:uppercase/);
assert.match(customerHeroCss(), /\.dynex-hero__eyebrow\{[^}]*letter-spacing:\.16em/);
assert.equal(fs.existsSync(path.join(process.cwd(), "site/images/brand/dynex-hero-products.jpg")), true);
assert.match(customerHeroCss(), /header\.dynex-site/);
assert.match(customerHeroCss(), /a\.dynex-site__quote[\s\S]*color:#0e1b2c !important/i);
assert.match(customerHeroCss(), /a\.dynex-hero__btn\.dynex-hero__btn--ghost:hover[\s\S]*#17293F !important/i);
assert.match(customerHeroCss(), /a\.dynex-hero__btn:hover\{[^}]*font-size:16px/);
assert.match(customerHeroCss(), /\.dynex-site__nav a[\s\S]*color:#0e1b2c !important/i);
assert.match(customerHeaderHtml(), /dynex-site__navlink/);

const home = loadDocument(pageFile([]));
assert.match(home.body, /<header class="dynex-site"/);
assert.match(home.body, /class="dynex-hero__ph"/);
assert.equal(home.body.includes('id="h3d-navbar"'), false);
assert.equal(home.body.includes("cnc-hero"), false);
assert.match(home.body, /dynex-hero-products\.jpg/);
assert.match(home.body, /Four services, one accountable partner/);
assert.match(home.body, /Sourcing &amp; Quality Assurance/);
assert.match(home.body, /Logistic Services/);
assert.match(home.body, /Product Design &amp; Improvement/);
assert.match(home.body, /OEM &amp; ODM/);
assert.match(home.body, /Learn more →/);
assert.match(home.body, /href="\/services\/sourcing-qa\/"[^>]*>Learn more →/);
assert.match(home.body, /href="\/services\/logistics\/"[^>]*>Learn more →/);
assert.match(home.body, /href="\/services\/product-design\/"[^>]*>Learn more →/);
assert.match(home.body, /href="\/services\/oem-odm\/"[^>]*>Learn more →/);
assert.equal(/class="u-text-strong"[^>]*href="\/(?:cnc-machining|3d-printing|sheet-metal-fabrication|injection-molding)\/"/.test(home.body), false);
assert.match(home.body, /class="dynex-cap__num">01</);
assert.match(home.body, /class="dynex-cap__num">04</);
assert.match(home.body, /In-production and pre-shipment inspection with photo reports/);
assert.match(home.body, /Multi-supplier consolidation, booking, export documents/);
assert.match(home.body, /value engineering of existing items/);
assert.match(home.body, /DYNEX-developed designs under your label/);
assert.equal(home.body.includes("IPQC, final inspection, and NCR/SCAR follow-up."), false);
assert.match(home.body, /id="manufacturing-capabilities"/);
assert.match(home.body, /src="\/images\/brand\/dynex-service-sourcing\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-service-logistics\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-service-design\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-service-oem\.jpg"/);
assert.match(home.body, /<footer class="dynex-foot">/);
assert.match(home.body, /Trusted Connection/);
assert.equal(home.body.includes("pardot-newsletter"), false);
assert.equal(home.body.includes("Sign me up"), false);
assert.equal(home.body.includes("footer-menu__socials"), false);
assert.match(home.body, /CNC shop in Binh Duong, Vietnam/);
assert.match(home.body, /src="\/images\/brand\/dynex-plant-binh-duong\.jpg"/);
assert.match(home.body, /Injection molding plant in Dong Nai/);
assert.match(home.body, /Sheet metal shop in Ho Chi Minh City/);
assert.match(home.body, /Tooling workshop in Thu Dau Mot/);
assert.match(home.body, /Hardware assembly in Long An/);
assert.match(home.body, /Export warehouse in Cat Lai/);
assert.equal(home.body.includes("3D printing factory in Netherlands"), false);
assert.equal(home.body.includes("3D printing facility in Texas, US"), false);
assert.equal(home.body.includes("CNC machining factory in China"), false);
assert.equal(home.body.includes("Sheet metal facility in Shenzhen, China"), false);
assert.equal(home.body.includes("HP 3D Jet Fusion"), false);

const plantSlide = `<div class="content-cards-gallery__slide"><img class="lazy-load" src="/images/trans.gif" data-src="/cdn/old.webp" alt="CNC machining factory in China"><div class="overlay"><span>CNC machining factory in China</span></div><table><tbody><tr><td>Capabilities</td><td>Mazak</td></tr></tbody></table></div>`;
const planted = applyPlantGallery(plantSlide);
assert.match(planted, /alt="Export warehouse in Cat Lai"/);
assert.match(planted, /data-src="\/images\/brand\/dynex-plant-cat-lai\.jpg"/);
assert.match(planted, /Carton count and photo check/);
assert.equal(planted.includes("Mazak"), false);
assert.equal(applyPlantGallery("<p>untouched</p>"), "<p>untouched</p>");

const footer = customerFooterHtml();
assert.match(footer, /<footer class="dynex-foot">/);
assert.match(footer, /Trusted Connection/);
assert.match(footer, /Sourcing &amp; QA/);
assert.match(footer, /href="\/services\/logistics\/"/);
assert.match(footer, /href="\/services\/product-design\/"/);
assert.match(footer, /href="\/services\/oem-odm\/"/);
assert.match(footer, />About Us</);
assert.match(footer, /sales@dynex\.vn/);
assert.match(footer, /\+84 28 7300 1846/);
assert.match(footer, /© 2026 DYNEX · www\.dynex\.vn/);
assert.equal(footer.includes("Sign me up"), false);
assert.equal(footer.includes("facebook.com"), false);
const swapped = applyCustomerFooter(`<footer class="section--black"><p>Sign me up</p></footer><p>after</p>`);
assert.match(swapped, /footer class="dynex-foot"/);
assert.match(swapped, /<p>after<\/p>/);
assert.equal(swapped.includes("Sign me up"), false);
assert.equal(applyCustomerFooter("<p>no footer</p>"), "<p>no footer</p>");
assert.match(customerHeroCss(), /footer\.dynex-foot\{[^}]*#0e1b2c/i);
assert.match(customerHeroCss(), /a\.dynex-foot__link[\s\S]*#bfcbda/i);
assert.match(customerHeroCss(), /content-cards--capabilities \.card img\{object-position:center/);
assert.match(home.body, /class="u-anchor-overlay"[^>]*>\s*<\/a\s*>/);
assert.equal(/class="u-anchor-overlay"[^>]*>[^<]*Sourcing/.test(home.body), false);
assert.match(home.body, /content-cards--capabilities/);
assert.equal(home.scripts.some((script) => script.src?.includes("hero-toggle.js")), false);

const sourcing = loadDocument(pageFile(["services", "sourcing-qa"]));
assert.equal(sourcing.title, "Sourcing & Quality Assurance | DYNEX");
assert.match(sourcing.body, /<header class="dynex-site"/);
assert.match(sourcing.body, /<section class="dynex-hero"/);
assert.match(sourcing.body, /<h1\b[^>]*>Sourcing &amp; Quality Assurance<\/h1>/);
assert.match(sourcing.body, /Request a Quote/);
assert.equal(/<header\b[^>]*\bh3d-navbar/.test(sourcing.body), false);
assert.equal(sourcing.body.includes('class="cnc-hero'), false);
assert.equal(sourcing.body.includes("Trustpilot"), false);
assert.match(sourcing.body, /Sourcing &amp; Quality Assurance/);
assert.match(sourcing.styles, /id="dynex-brand-colors"/);
const badge = stripTrustpilot(
  `<div class="image"><div class="trustpilot-container"><div class="desktop"><div class="trustpilot-widget"><a href="https://www.trustpilot.com/review/hubs.com">Trustpilot</a></div></div></div><img src="x"></div>`,
);
assert.equal(badge.includes("Trustpilot"), false);
assert.match(badge, /<img src="x">/);

const cleared = clearImageOverlayText(`<a href="/3d-printing/fdm/" class="u-anchor-overlay">FDM</a>`);
assert.match(cleared, /aria-label="FDM"/);
assert.match(cleared, /class="u-anchor-overlay"[^>]*>\s*<\/a>/);
assert.equal(cleared.includes(">FDM<"), false);

const logistics = loadDocument(pageFile(["services", "logistics"]));
assert.equal(logistics.title, "Logistic Services | DYNEX");
assert.match(logistics.body, /Logistic Services/);
assert.match(logistics.body, /<div class="title">FDM<\/div>/);
assert.equal(/class="u-anchor-overlay"[^>]*>\s*[^<\s]/.test(logistics.body), false);
const design = loadDocument(pageFile(["services", "product-design"]));
assert.equal(design.title, "Product Design & Improvement | DYNEX");
const oem = loadDocument(pageFile(["services", "oem-odm"]));
assert.equal(oem.title, "OEM & ODM | DYNEX");
assert.match(oem.body, /OEM &amp; ODM/);

const about = loadDocument(pageFile(["about"]));
assert.match(about.body, /<header class="dynex-site"/);
assert.match(about.body, /<section class="dynex-hero"/);
assert.equal(/<header\b[^>]*\bh3d-navbar/.test(about.body), false);
assert.equal(about.body.includes('class="cnc-hero'), false);

console.log("apply-customer-hero.test.ts ok");
