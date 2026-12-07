import assert from "node:assert/strict";
import { applyCategoryGallery } from "./apply-category-gallery";
import { loadDocument, pageFile } from "./markup";

const home = loadDocument(pageFile([]));
assert.match(home.body, /id="products"/);
assert.equal(home.body.includes('id="case-studies-gallery"'), false);
assert.match(home.body, /Categories we know inside out/);
assert.match(home.body, /Five categories, plus outdoor hardware programs when a buyer needs a sixth line/);
assert.match(home.body, /Lawn &amp; Garden|Lawn & Garden/);
assert.match(home.body, /Garden tools, watering accessories, carts and planters\./);
assert.match(home.body, /Hitches, ball mounts, hitch pins and receivers\./);
assert.match(home.body, /Ratchet straps, cargo nets, bars and anchors\./);
assert.match(home.body, /Molded parts, housings and technical components\./);
assert.match(home.body, /Mold and fixture design, built to cut cost\./);
assert.match(home.body, /Outdoor Hardware Programs/);
assert.match(home.body, /Extra outdoor lines when a buyer needs a sixth category\./);
assert.match(home.body, /src="\/images\/brand\/dynex-product-lawn-garden\.jpg"/);
assert.match(home.body, /src="\/images\/brand\/dynex-product-outdoor\.jpg"/);
assert.match(home.body, /data-vi="Sân vườn"[^>]*>Lawn &amp; Garden</);
assert.match(home.body, /data-vi="Chương trình phụ kiện ngoài trời"[^>]*>Outdoor Hardware Programs</);
assert.equal(home.body.includes(">DroneSeed<"), false);
assert.equal(home.body.includes(">Kepler<"), false);

const sample = `<section id="case-studies-gallery"><div class="content-cards-gallery"><div class="content-cards-gallery__slide" style="height: 375px"><img src="/old.jpg" data-src="/old.jpg" alt="x" /><div class="overlay"><div class="title" onclick=""><span>Old</span></div><div class="content"><p>Old body</p><a href="/blog/x">Learn more</a></div></div></div></div></section>`;
const next = applyCategoryGallery(sample);
assert.match(next, /id="products"/);
assert.match(next, /Lawn &amp; Garden/);
assert.match(next, /Outdoor Hardware Programs/);
assert.equal(next.includes("Learn more"), false);
assert.equal(next.includes("Old body"), false);

console.log("apply-category-gallery.test.ts ok");
