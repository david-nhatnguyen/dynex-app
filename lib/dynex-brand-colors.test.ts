import assert from "node:assert/strict";
import { brandTriad, theme } from "../content/dynex";
import { dynexBrandColorsCss } from "./dynex-brand-colors";

/** Hex from customer `not_commit/customer-style/dynex-website 3/css/style.css` :root */
const customer = {
  navy: "#0E1B2C",
  navy2: "#17293F",
  orange: "#F26B1D",
  orange2: "#F58A4B",
  blue: "#2F80C8",
  blue2: "#1F5F99",
  bg: "#F6F5F1",
  bg2: "#ECEAE3",
  ink2: "#46505E",
  muted: "#5E6877",
  line: "#DCD9D0",
  rust: "#B8480C",
} as const;

function norm(hex: string) {
  return hex.toLowerCase();
}

assert.equal(norm(theme.navy), norm(customer.navy));
assert.equal(norm(theme.navy2), norm(customer.navy2));
assert.equal(norm(theme.orange), norm(customer.orange));
assert.equal(norm(theme.orange2), norm(customer.orange2));
assert.equal(norm(theme.blue), norm(customer.blue));
assert.equal(norm(theme.blue2), norm(customer.blue2));
assert.equal(norm(theme.bg), norm(customer.bg));
assert.equal(norm(theme.bg2), norm(customer.bg2));
assert.equal(norm(theme.ink2), norm(customer.ink2));
assert.equal(norm(theme.muted), norm(customer.muted));
assert.equal(norm(theme.line), norm(customer.line));
assert.equal(norm(theme.rust), norm(customer.rust));

assert.equal(brandTriad.orange, theme.orange);
assert.equal(brandTriad.blue, theme.blue);
assert.equal(brandTriad.black, theme.navy);
assert.notEqual(brandTriad.black, "#000000");
assert.notEqual(brandTriad.black, "#000");

const css = dynexBrandColorsCss();
assert.match(css, /id="dynex-brand-colors"/);
assert.match(css, /--dynex-triad-orange:#f26b1d/);
assert.match(css, /--dynex-triad-blue:#2f80c8/);
assert.match(css, /--dynex-triad-black:#0e1b2c/);
assert.match(css, /background-color:var\(--dynex-bg\)/);
assert.match(css, /\.h3d-navbar a,[\s\S]*?color:var\(--dynex-triad-black\)/);
assert.equal(/^a,/.test(css.trim()) || /(?:^|\n)a,\n/.test(css), false);
assert.equal(css.includes("a.u-anchor-overlay"), false);
assert.match(css, /:not\(\.dynex-foot__link\)/);
assert.match(css, /:not\(\.dynex-site__navlink\)/);
assert.match(css, /:not\(\.dynex-quality__btn\)/);
assert.match(css, /:not\(\.dynex-contact-cta__btn\)/);
assert.match(css, /:not\(\.dynex-about__line-link\)/);
assert.equal(css.includes("<header"), false);
assert.equal(css.includes("<div"), false);

console.log("dynex-brand-colors.test.ts ok");
