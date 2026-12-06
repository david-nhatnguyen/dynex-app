export const DYNEX_LOGO_SRC = "/images/brand/logo.svg";

const LOGO_IMG = `<img class="h3d-navbar__logo dynex-brand-logo" src="${DYNEX_LOGO_SRC}" alt="DYNEX" width="168" height="36" />`;

/** Swap Protolabs SVG <use> logos for customer logo.svg — keeps surrounding anchors. */
export function applyDynexLogo(html: string) {
  return html.replace(/<svg\b[^>]*class="[^"]*h3d-navbar__logo[^"]*"[\s\S]*?<\/svg>/gi, LOGO_IMG);
}
