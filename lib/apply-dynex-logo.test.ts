import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DYNEX_LOGO_SRC, applyDynexLogo } from "./apply-dynex-logo";

const sample = `<a href="/"><svg class="h3d-navbar__logo" height="48" width="190" viewBox="0 0 600 128.97">
<title>Go to homepage</title>
<use class="h3d-navbar__logo" xlink:href="/images/main-logo/svg/pl_logo_white.svg#Artboard" x="0" y="5"/>
</svg></a>`;

const out = applyDynexLogo(sample);
assert.match(out, new RegExp(`src="${DYNEX_LOGO_SRC}"`));
assert.match(out, /alt="DYNEX"/);
assert.doesNotMatch(out, /pl_logo_white/);
assert.doesNotMatch(out, /<svg/);

const brand = path.join(process.cwd(), "site/images/brand/favicon.svg");
const svg = fs.readFileSync(brand, "utf8");
assert.match(svg, /#0E1B2C/);
assert.match(svg, /#F26B1D/);
assert.match(svg, /#2F80C8/);
assert.equal(fs.existsSync(path.join(process.cwd(), "public/favicon.ico")), true);
assert.equal(fs.existsSync(path.join(process.cwd(), "site/images/icons/favicon-32x32.png")), true);

console.log("apply-dynex-logo.test.ts ok");
