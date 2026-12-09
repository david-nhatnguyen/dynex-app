import { brandTriad, theme } from "@/content/dynex";

/**
 * Color-only overlay for the Hubs clone shell.
 * Header = cream + navy type (customer). Blue = content links only — never paint the whole header.
 */
export function dynexBrandColorsCss() {
  const t = theme;
  return `<style id="dynex-brand-colors">
:root{
  --dynex-navy:${t.navy};
  --dynex-navy2:${t.navy2};
  --dynex-orange:${t.orange};
  --dynex-orange2:${t.orange2};
  --dynex-blue:${t.blue};
  --dynex-blue2:${t.blue2};
  --dynex-bg:${t.bg};
  --dynex-bg2:${t.bg2};
  --dynex-ink2:${t.ink2};
  --dynex-muted:${t.muted};
  --dynex-line:${t.line};
  --dynex-rust:${t.rust};
  --dynex-on-dark:${t.onDark};
  --dynex-rule-dark:${t.ruleDark};
  --dynex-triad-orange:${brandTriad.orange};
  --dynex-triad-blue:${brandTriad.blue};
  --dynex-triad-black:${brandTriad.black};
}
html,body{background:var(--dynex-bg);color:var(--dynex-triad-black)}

/* HEADER — cream bar, navy type (NOT blue). Customer header.site */
header.h3d-navbar,
.h3d-navbar,
.h3d-navbar.is-active,
.h3d-navbar.is-fixed,
.h3d-navbar.is-scrolled,
.h3d-navbar.is-transparent{
  background-color:var(--dynex-bg) !important;
  background-image:none !important;
  color:var(--dynex-triad-black) !important;
  border-bottom:1px solid var(--dynex-line) !important;
  box-shadow:none !important;
}
.h3d-navbar a,
.h3d-navbar a:visited,
.h3d-navbar .h3d-navbar__link,
.h3d-navbar .h3d-navbar__link--main-link,
.h3d-navbar .title,
.h3d-navbar .subtitle,
.h3d-navbar .material-icons,
.h3d-navbar .h3d-navbar__hamburger svg,
.h3d-navbar .h3d-navbar__hamburger path{
  color:var(--dynex-triad-black) !important;
  fill:var(--dynex-triad-black) !important;
}
.h3d-navbar .h3d-navbar__link--main-link:hover,
.h3d-navbar .h3d-navbar__link--main-link.open{
  border-bottom-color:var(--dynex-triad-orange) !important;
  color:var(--dynex-triad-black) !important;
}
img.dynex-brand-logo,
.h3d-navbar__logo.dynex-brand-logo{
  display:block !important;
  height:36px !important;
  width:auto !important;
  max-width:168px !important;
  object-fit:contain;
}

/* ORANGE — header CTA (customer .btn) */
.h3d-navbar__primary-cta.h3d-button,
.h3d-navbar .h3d-button--primary,
a.h3d-button.h3d-button--primary.h3d-navbar__primary-cta{
  background:var(--dynex-triad-orange) !important;
  border-color:var(--dynex-triad-orange) !important;
  color:var(--dynex-triad-black) !important;
}
.h3d-navbar__primary-cta.h3d-button:hover{
  background:var(--dynex-orange2) !important;
  border-color:var(--dynex-orange2) !important;
  color:var(--dynex-triad-black) !important;
}

/* BLUE — content links only (customer a{color:var(--blue)}) — exclude navbar + orange CTAs */
.container > *:not(header):not(.h3d-navbar) a:not(.h3d-button):not(.button--primary):not(.button--secondary):not(.dynex-hero__btn):not(.dynex-site__quote):not(.dynex-quality__btn):not(.dynex-contact-cta__btn):not(.dynex-about__line-link):not(.dynex-site__navlink):not(.dynex-site__logo):not(.dynex-foot__link):not(.dynex-foot__logo):not(.u-anchor-overlay),
main a:not(.h3d-button):not(.h3d-navbar a):not(.button--primary):not(.dynex-hero__btn):not(.dynex-site__quote):not(.dynex-quality__btn):not(.dynex-contact-cta__btn):not(.dynex-about__line-link):not(.dynex-site__navlink):not(.dynex-site__logo):not(.dynex-foot__link):not(.dynex-foot__logo):not(.u-anchor-overlay),
.h3d-link:not(.h3d-navbar *),
.u-text-blue,
.u-text-primary:not(.h3d-navbar *){
  color:var(--dynex-triad-blue) !important;
}
.container > *:not(header):not(.h3d-navbar) a:not(.h3d-button):not(.dynex-hero__btn):not(.dynex-site__quote):not(.dynex-quality__btn):not(.dynex-contact-cta__btn):not(.dynex-about__line-link):not(.dynex-site__navlink):not(.dynex-site__logo):not(.dynex-foot__link):not(.dynex-foot__logo):not(.u-anchor-overlay):hover,
main a:not(.h3d-button):not(.h3d-navbar a):not(.dynex-hero__btn):not(.dynex-site__quote):not(.dynex-quality__btn):not(.dynex-contact-cta__btn):not(.dynex-about__line-link):not(.dynex-site__navlink):not(.dynex-site__logo):not(.dynex-foot__link):not(.dynex-foot__logo):not(.u-anchor-overlay):hover{
  color:var(--dynex-blue2) !important;
}

/* BLACK — dark surfaces = navy. background-color keeps images. */
.section--black,
.section--dark-grey,
footer.section--black,
.footer-menu,
footer{
  background-color:var(--dynex-triad-black) !important;
  color:var(--dynex-on-dark) !important;
}
.section--black h1,
.section--black h2,
.section--black h3,
.section--black h4,
.section--black .u-text-primary{
  color:#fff !important;
}
footer a,
.footer-menu a,
.footer-menu__link,
.section--black a,
.section--black a:visited{
  color:var(--dynex-on-dark) !important;
}
footer a:hover,
.footer-menu a:hover,
.section--black a:hover{
  color:#fff !important;
}

/* Body CTAs */
.h3d-button--primary:not(.h3d-navbar__primary-cta),
.button--primary:not(.h3d-navbar__primary-cta),
a.button--primary:not(.h3d-navbar__primary-cta){
  background:var(--dynex-triad-orange) !important;
  border-color:var(--dynex-triad-orange) !important;
  color:#fff !important;
}
.h3d-button--secondary,
.button--secondary{
  border-color:var(--dynex-triad-black) !important;
  color:var(--dynex-triad-black) !important;
}
.u-text-orange,
.u-color-orange{
  color:var(--dynex-triad-orange) !important;
}
</style>`;
}
