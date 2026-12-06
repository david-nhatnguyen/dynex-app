import assert from "node:assert/strict";
import { hydrateLazyAssets } from "./hydrate-lazy-assets";

const img = `<img class="lazy-load" alt="" src="/images/trans.gif" data-src="/cdn/foo.webp" />`;
const out = hydrateLazyAssets(img);
assert.match(out, /src="\/cdn\/foo\.webp"/);
assert.doesNotMatch(out, /src="\/images\/trans\.gif"/);

const bg = `<div class="background-image lazy-load" data-src="/cdn/bar.webp"></div>`;
const bgOut = hydrateLazyAssets(bg);
assert.match(bgOut, /background-image:url\('\/cdn\/bar\.webp'\)/);

const untouched = `<img src="/cdn/ready.webp" alt="x" />`;
assert.equal(hydrateLazyAssets(untouched), untouched);

console.log("hydrate-lazy-assets.test.ts ok");
