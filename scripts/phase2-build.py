#!/usr/bin/env python3
"""Phase 2: write the DYNEX pages into web/ using the template's own markup and classes.

Every block below is a template component copied from the Phase 1 output (web/ before this step):
only text, images and links change. Nothing here adds a class the template CSS does not already
style. EN text is in the markup; VI text rides along in data-vi (switched by assets/js/main.js).

    python3 scripts/phase2-build.py

Content sources: not_commit/dynex-website 4/*.html (copy, EN + VI) and content/dynex.ts (company data).
"""
from __future__ import annotations

import html
import json
import re
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
BRAND = ROOT / "scripts/web-src/brand"  # favicon, app icon and template icons copied out of the old site/ mirror
PHOTOS = ROOT / "scripts/web-src/photos"  # real photos (Unsplash License), see CREDITS.md
SITE_URL = "https://www.dynex.vn"

COMPANY = {
    "name": "DYNEX",
    "legal": "DYNEX Joint Stock Company",
    "email": "sales@dynex.vn",
    "phone": "+84 28 7300 1846",
    "phone_href": "+842873001846",
    "street": "Level 8, 36 Nguyen Hue, Ben Nghe, District 1",
    "city": "Ho Chi Minh City",
    "country": "Vietnam",
    "reply_hours": 24,
    "factories": "48+",
    "years": "12",
}


# ----------------------------------------------------------------------------- helpers
def vi(text: str) -> str:
    """data-vi attribute: the Vietnamese innerHTML, attribute-escaped."""
    return f' data-vi="{html.escape(text, quote=True)}"'


def T(tag: str, en: str, vi_text: str, attrs: str = "") -> str:
    """Element whose inner HTML switches between EN and VI."""
    return f"<{tag}{attrs}{vi(vi_text)}>{en}</{tag}>"


IMAGES: dict[str, tuple[int, int]] = {}


def brand_image(src: str, name: str, max_w: int = 1280, ratio: tuple[int, int] = (4, 3), focus_y: float = 0.5) -> str:
    """Crop a photo from PHOTOS to the slot's aspect ratio, save it to web/assets/img as WebP; return its URL."""
    out = WEB / "assets/img" / f"{name}.webp"
    im = Image.open(PHOTOS / src).convert("RGB")
    rw, rh = ratio
    if im.width * rh > im.height * rw:  # too wide: trim the sides evenly
        w = round(im.height * rw / rh)
        x = (im.width - w) // 2
        im = im.crop((x, 0, x + w, im.height))
    else:  # too tall: trim top/bottom around focus_y
        h = round(im.width * rh / rw)
        y = min(max(round((im.height - h) * focus_y), 0), im.height - h)
        im = im.crop((0, y, im.width, y + h))
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(out, "WEBP", quality=82, method=6)
    url = f"/assets/img/{name}.webp"
    IMAGES[url] = im.size
    return url


def img(url: str, alt: str, alt_vi: str = "", extra: str = 'loading="lazy" decoding="async"') -> str:
    w, h = IMAGES[url]
    a = f' data-vi-alt="{html.escape(alt_vi, quote=True)}"' if alt_vi else ""
    return f'<img {extra} alt="{html.escape(alt, quote=True)}"{a} src="{url}" width="{w}" height="{h}">'


# The site does not load Montserrat, so "DYNE" renders in a fallback font whose width varies.
# textLength pins the word to 200 units in every font, so the X mark can sit right after the E.
LOGO_W = 272  # viewBox width: text 0-200, mark 198-271
LOGO_PATHS = """<text x="0" y="68" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="68" letter-spacing="4" textLength="200" fill="{fill}">DYNE</text><g transform="translate(198,6) scale(.5)"><line x1="16" y1="40" x2="112" y2="136" stroke="#2F80C8" stroke-width="27" stroke-linecap="round"/><line x1="16" y1="136" x2="96" y2="56" stroke="#F26B1D" stroke-width="27" stroke-linecap="round"/><polygon points="146,6 72,24 128,80" fill="#F26B1D"/></g>"""


def logo_svg(height: int, width: int) -> str:
    return (
        f'<svg class="h3d-navbar__logo" height="{height}" width="{width}" viewBox="0 0 {LOGO_W} 90" role="img" aria-label="DYNEX">'
        f"<title>DYNEX</title>{LOGO_PATHS.format(fill='#FFFFFF')}</svg>"
    )


FLAG_EN = """<svg aria-hidden="true" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect y="85.331" style="fill:#F0F0F0;" width="512" height="341.337"/><rect y="85.331" style="fill:#D80027;" width="512" height="37.9"/><rect y="161.3" style="fill:#D80027;" width="512" height="37.9"/><rect y="237" style="fill:#D80027;" width="512" height="37.9"/><rect y="313" style="fill:#D80027;" width="512" height="37.9"/><rect y="388.7" style="fill:#D80027;" width="512" height="37.9"/><rect y="85.331" style="fill:#2E52B2;" width="256" height="183.8"/></svg>"""
FLAG_VI = """<svg aria-hidden="true" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect y="85.331" style="fill:#D80027;" width="512" height="341.337"/><polygon style="fill:#FFDA44;" points="256,157.4 279.7,230.3 356.3,230.3 294.3,275.3 318,348.2 256,303.1 194,348.2 217.7,275.3 155.7,230.3 232.3,230.3"/></svg>"""

LOCK = """<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z"/></svg>"""

ARROW = '<i class="material-icons" data-icon="arrow_forward"></i>'


# ----------------------------------------------------------------------------- shared chrome
NAV = [
    ("/about/", "About", "Giới thiệu", "Who we are and what DYNEX means", "Chúng tôi là ai và DYNEX có ý nghĩa gì"),
    ("/services/", "Services", "Dịch vụ", "Four services, one accountable partner", "Bốn dịch vụ, một đối tác chịu trách nhiệm"),
    ("/#products", "Products", "Sản phẩm", "Categories we know inside out", "Những nhóm hàng chúng tôi nắm rõ"),
    ("/#process", "How We Work", "Quy trình", "From idea to your warehouses in six steps", "Từ ý tưởng đến kho hàng của bạn trong sáu bước"),
    ("/#quality", "Quality", "Chất lượng", "See exactly what you get before it ships", "Thấy rõ hàng hóa của bạn trước khi xuất"),
    ("/contact/", "Contact", "Liên hệ", "Send us your product idea or drawing", "Gửi ý tưởng hoặc bản vẽ sản phẩm của bạn"),
]

PRODUCTS = [
    # image, EN name, VI name, EN line, VI line
    ("dynex-product-lawn-garden", "Lawn &amp; Garden", "Sân vườn", "Garden tools, watering accessories, carts and planters.", "Dụng cụ làm vườn, phụ kiện tưới, xe đẩy và chậu cây."),
    ("dynex-product-towing", "Towing", "Kéo xe (Towing)", "Hitches, ball mounts, hitch pins and receivers.", "Móc kéo, ball mount, chốt hitch và receiver."),
    ("dynex-product-cargo", "Cargo Management", "Chằng buộc hàng hóa", "Ratchet straps, cargo nets, bars and anchors.", "Dây ratchet, lưới chằng hàng, thanh chống và điểm neo."),
    ("dynex-product-injection", "Plastic Injection Molding", "Ép nhựa", "Molded parts, housings and technical components.", "Chi tiết ép, vỏ và linh kiện kỹ thuật bằng nhựa."),
    ("dynex-product-tool-design", "Tool Design", "Thiết kế khuôn &amp; dụng cụ", "Mold and fixture design, built to cut cost.", "Thiết kế khuôn và đồ gá, tối ưu để giảm chi phí."),
]

SERVICES = [
    # slug, image, EN name, VI name, EN tagline, VI tagline
    ("sourcing-qa", "dynex-service-sourcing", "Sourcing &amp; Quality Assurance", "Tìm nguồn hàng &amp; Đảm bảo chất lượng",
     "From finding the right factory to checking the goods before they ship.", "Từ việc tìm đúng nhà máy đến kiểm tra hàng trước khi xuất.",
     "Sourcing &amp; QA", "Tìm nguồn hàng &amp; QA"),
    ("logistics", "dynex-service-logistics", "Logistic Services", "Dịch vụ Logistics",
     "One shipment, one contact, from several factories to your warehouses.", "Một lô hàng, một đầu mối, từ nhiều nhà máy đến kho của bạn.",
     "Logistic Services", "Dịch vụ Logistics"),
    ("product-design", "dynex-service-design", "Product Design &amp; Improvement", "Thiết kế &amp; Cải tiến sản phẩm",
     "From an idea or a sample to a design that is ready to produce.", "Từ ý tưởng hoặc mẫu đến thiết kế sẵn sàng sản xuất.",
     "Product Design", "Thiết kế sản phẩm"),
    ("oem-odm", "dynex-service-oem", "OEM &amp; ODM", "OEM &amp; ODM",
     "Two ways to work with us. Both under your brand.", "Hai cách hợp tác với chúng tôi. Cả hai đều dưới thương hiệu của bạn.",
     "OEM &amp; ODM", "OEM &amp; ODM"),
]


def head(route: str, title: str, title_vi: str, desc: str, jsonld: list[dict], robots: str = "index, follow") -> str:
    canonical = SITE_URL + route
    ld = "\n".join(
        f'<script type="application/ld+json">{json.dumps(j, ensure_ascii=False, separators=(",", ":"))}</script>' for j in jsonld
    )
    e = lambda s: html.escape(s, quote=True)  # noqa: E731
    return f"""<head>
<meta charset="utf-8">
<script>(function(){{try{{var q=/[?&]theme=(brand|template)(?=&|$)/.exec(location.search),t=q?q[1]:localStorage.getItem("dynex-theme");if(q)localStorage.setItem("dynex-theme",t);if(t==="brand")document.documentElement.setAttribute("data-theme","brand")}}catch(e){{}}}})()</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{canonical}">
<meta name="robots" content="{robots}">
<meta name="theme-color" content="#000000">
<meta name="author" content="DYNEX">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DYNEX">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="vi_VN">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE_URL}/assets/img/dynex-og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{SITE_URL}/assets/img/dynex-og.jpg">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
<link rel="apple-touch-icon" href="/assets/img/apple-icon-180x180.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/lineto-circular-book.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/lineto-circular-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css">
<link rel="stylesheet" href="/assets/css/deferred.css">
<link rel="stylesheet" href="/assets/css/optional.css">
<link rel="stylesheet" href="/assets/css/dynex.css">
<link rel="stylesheet" href="/assets/css/dynex-theme.css">
<script src="/assets/js/main.js" defer></script>
{ld}
</head>""", e(title_vi)


def lang_links() -> str:
    return (
        f'<a class="h3d-navbar__item h3d-navbar__link h3d-navbar__link--flag h3d-navbar__link--narrow" href="?lang=en" data-set-lang="en" hreflang="en">{FLAG_EN}English</a>\n'
        f'<a class="h3d-navbar__item h3d-navbar__link h3d-navbar__link--flag h3d-navbar__link--narrow" href="?lang=vi" data-set-lang="vi" hreflang="vi">{FLAG_VI}Tiếng Việt</a>'
    )


def theme_toggle(cls: str) -> str:
    """Switch between the template colours and the DYNEX Orange / Blue / Black theme."""
    return (
        f'<button type="button" class="{cls} dynex-theme-toggle" role="switch" aria-checked="false" data-theme-toggle>'
        '<span class="dynex-theme-toggle__swatch" aria-hidden="true"><i></i><i></i><i></i></span>'
        f'{T("span", "DYNEX colors", "Màu DYNEX")}'
        '<span class="dynex-theme-toggle__switch" aria-hidden="true"></span>'
        "</button>"
    )


def banner() -> str:
    return f"""<div class="section--align-header message-banner" id="message-banner">
    <div class="message-banner__links">
        <a href="mailto:{COMPANY['email']}" class="message-banner__text"><span>{COMPANY['email']}</span></a>
        <div class="is-clickable message-banner__text message-banner__flags" data-lang-menu>
            <span data-lang-flag="en">{FLAG_EN}</span><span data-lang-flag="vi" hidden>{FLAG_VI}</span>
            <strong data-lang-current>EN</strong>
            <div class="h3d-navbar__dropdown h3d-navbar__dropdown--floating is-right">
                <div class="h3d-navbar__dropdown-card">
{lang_links()}
                </div>
            </div>
        </div>
        {theme_toggle("message-banner__text")}
    </div>
</div>"""


def header(active: str) -> str:
    links = []
    for href, en, vi_, sub, sub_vi in NAV:
        cur = ' aria-current="page"' if href == active else ""
        links.append(f"""  <a href="{href}" class="h3d-navbar__link--main-link"{cur}>
    <i class="material-icons before" data-icon="chevron_right"></i>
    {T("span", en, vi_, ' class="title"')}
    <i class="material-icons after" data-icon="chevron_right"></i>
    {T("span", sub, sub_vi, ' class="subtitle"')}
  </a>""")
    nav = "\n".join(links)
    return f"""<header class="h3d-navbar is-fixed" id="h3d-navbar">
  <div class="h3d-navbar__brand">
    <a href="/" class="u-link-unstyled" style="display: flex; margin-bottom: 10.5px; margin-top: 8.5px" aria-label="DYNEX home">
      {logo_svg(48, 123)}
    </a>
    <a class="h3d-button h3d-button--s h3d-button--primary h3d-navbar__primary-cta" href="/contact/"{vi("Nhận báo giá")}>Get a Quote</a>
    <span id="navbar__hamburger" class="h3d-navbar__hamburger icon" role="button" tabindex="0" aria-label="Menu" aria-controls="navbar__menu" aria-expanded="false">
      <svg id="menu" xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" aria-hidden="true"><path d="M0 0h24v24H0z" fill="none"/><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" fill="currentColor"/></svg>
      <svg id="close" xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" aria-hidden="true"><path d="M0 0h24v24H0z" fill="none"/><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/></svg>
    </span>
  </div>
  <nav id="navbar__menu" class="h3d-navbar__menu" aria-label="Main">
    <div class="navbar__menu--mobile-top">
      <div class="h3d-navbar__end util-text-extra-small">
        <div class="h3d-navbar__main-links">
{nav}
        </div>
        <div class="h3d-navbar__item h3d-navbar__item--cta2">
          <a class="h3d-navbar__link h3d-navbar__link--button h3d-button h3d-button--s h3d-button--primary" href="/contact/">
            {T("p", "Get a Quote", "Nhận báo giá")}
          </a>
        </div>
      </div>
    </div>
    <div class="navbar__menu--mobile-bottom h3d-navbar__end">
      <!-- id is the template's CSS hook that shows this card in the mobile menu only -->
      <div class="h3d-navbar__item is-clickable" id="h3d-navbar__user" style="z-index: 3;">
        <div class="h3d-navbar__dropdown h3d-navbar__dropdown--floating h3d-navbar__dropdown--offset-top is-right">
          <div class="h3d-navbar__dropdown-card" aria-label="Language">
            <a href="?lang=en" class="h3d-navbar__item h3d-navbar__link" data-set-lang="en" hreflang="en" lang="en">English</a>
            <a href="?lang=vi" class="h3d-navbar__item h3d-navbar__link" data-set-lang="vi" hreflang="vi" lang="vi">Tiếng Việt</a>
            {theme_toggle("h3d-navbar__item h3d-navbar__link")}
          </div>
        </div>
      </div>
      <div class="message-banner">
  <div class="message-banner__text message-banner__text--phone  util-text-small">
    <p class="u-text-white"><a href="mailto:{COMPANY['email']}" class="u-text-white">{COMPANY['email']}</a></p>
  </div>
  <div class="h3d-navbar__banner-wrapper">
    <div class="h3d-navbar__dropdown-panel is-clickable">
      <a class="h3d-navbar__link h3d-navbar__link--flag" data-toggle-navbar-item="lang-item" href="#" aria-label="Language">
        <span data-lang-flag="en">{FLAG_EN}</span><span data-lang-flag="vi" hidden>{FLAG_VI}</span>
        <p data-lang-current>EN</p>
      </a>
      <div class="h3d-navbar__panel-detail">
        <div class="detail__item language-picker" data-item-id="lang-item">
          <div class="h3d-navbar__item--flex">
            <div class="h3d-navbar__link h3d-navbar__link--title close"{vi("Ngôn ngữ")}>Language</div>
            <div class="h3d-navbar__dropdown">
              <div class="h3d-navbar__dropdown-card">
                <a class="h3d-navbar__item h3d-navbar__link" href="?lang=en" data-set-lang="en" hreflang="en">English</a>
                <a class="h3d-navbar__item h3d-navbar__link" href="?lang=vi" data-set-lang="vi" hreflang="vi">Tiếng Việt</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
      </div>
    </div>
  </nav>
</header>"""


def footer() -> str:
    svc = "\n".join(
        f'          <li><a class="footer-menu__link" href="/services/#{s[0]}"{vi(s[7])}>{s[6]}</a></li>' for s in SERVICES
    )
    return f"""<footer class="section--black">
  <hr class="panel__separator panel__separator-grey panel__separator-bold">
  <section class="section section--extra-large section--no-margin u-margin-top-2 u-margin-bottom-2 footer-menu util-text-extra-small" aria-label="Footer">
  <div class="footer-menu__logo-container">
    <a href="/" class="u-link-unstyled" aria-label="DYNEX home">{logo_svg(40, 97)}</a>
    {T("p", "Trusted Connection", "Kết nối tin cậy", ' class="footer-menu__link"')}
  </div>
      <div class="footer-menu__container">
          <ul class="footer-menu__list">
          {T("li", "Services", "Dịch vụ", ' class="footer-menu__title u-text-white"')}
{svc}
          </ul>
      </div>
      <div class="footer-menu__container">
          <ul class="footer-menu__list">
          {T("li", "Company", "Công ty", ' class="footer-menu__title u-text-white"')}
          <li><a class="footer-menu__link" href="/about/"{vi("Về chúng tôi")}>About Us</a></li>
          <li><a class="footer-menu__link" href="/#products"{vi("Sản phẩm")}>Products</a></li>
          <li><a class="footer-menu__link" href="/#process"{vi("Quy trình")}>How We Work</a></li>
          <li><a class="footer-menu__link" href="/#quality"{vi("Chất lượng")}>Quality</a></li>
          </ul>
      </div>
      <div class="footer-menu__container">
          <ul class="footer-menu__list">
          {T("li", "Contact", "Liên hệ", ' class="footer-menu__title u-text-white"')}
          <li><a class="footer-menu__link" href="mailto:{COMPANY['email']}">{COMPANY['email']}</a></li>
          <li><a class="footer-menu__link" href="tel:{COMPANY['phone_href']}">{COMPANY['phone']}</a></li>
          {T("li", f"{COMPANY['street']}, {COMPANY['city']}, {COMPANY['country']}", f"{COMPANY['street']}, TP. Hồ Chí Minh, Việt Nam", ' class="footer-menu__link"')}
          <li><a class="footer-menu__link" href="/contact/"{vi("Nhận báo giá")}>Get a Quote</a></li>
          </ul>
      </div>
</section>
  <section class="section section--extra-large section--no-margin  u-margin-bottom-4">
    <hr class="panel__separator panel__separator-grey u-margin-top-4 footer__separator">
    <div class="footer__bottom">
      <span class="footer__copyright">© 2026 DYNEX · www.dynex.vn</span>
    </div>
  </section>
</footer>"""


def label(en: str, vi_text: str, on_dark: bool = False) -> str:
    """Small label above a heading, in the template's subtle text style."""
    cls = "u-text-subtle-on-black" if on_dark else "u-text-subtle util-text-small"
    return T("p", en, vi_text, f' class="{cls}"')


def section(sid: str, inner: str, bg: str = "section--background-light") -> str:
    return f"""    <div class="u-prevent-collapse"></div>
    <div class="{bg}">
        <section id="{sid}" class="section__landing-page">
{inner}
        </section>
    </div>"""


def cta_dark(title: str, title_vi: str, button: str, button_vi: str, href: str, sub: str = "", sub_vi: str = "") -> str:
    subtitle = f"""
      <div class="cta-subtitle">
        {T("p", sub, sub_vi)}
      </div>""" if sub else ""
    button_html = f'<a href="{href}" class="h3d-button h3d-button--primary"{vi(button_vi)}>{button}</a>'
    return f"""    <div class="u-prevent-collapse"></div>
  <div class="section--dark-grey">
    <div class="section section--tall content-cta-block content-cta-block--full-width-dark">
      {T("p", title, title_vi, ' class="content-cta-block__title"')}{subtitle}
      {f'<div class="u-margin-top-2">{button_html}</div>' if sub else button_html}
    </div>
  </div>"""


def back_to_top() -> str:
    """Floating back-to-top button: template round + black button with a Material icon."""
    return f"""<button type="button" class="h3d-button h3d-button--round h3d-button--black dynex-to-top" data-to-top>
  <i class="material-icons" aria-hidden="true" data-icon="keyboard_arrow_up"></i>
  {T("span", "Back to top", "Lên đầu trang", ' class="dynex-sr"')}
</button>"""


def page(route: str, active: str, title: str, title_vi: str, desc: str, body: str, jsonld: list[dict], robots: str = "index, follow") -> str:
    h, tvi = head(route, title, title_vi, desc, jsonld, robots)
    return f"""<!DOCTYPE html>
<html lang="en" data-title-vi="{tvi}">
{h}
<body>
{banner()}
{header(active)}
<main id="content">
  <div class="container">
{body}
  </div>
</main>
{footer()}
{back_to_top()}
</body>
</html>
"""


# ----------------------------------------------------------------------------- structured data
ORG = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": f"{SITE_URL}/#organization",
    "name": "DYNEX",
    "legalName": COMPANY["legal"],
    "url": SITE_URL + "/",
    "logo": f"{SITE_URL}/assets/img/dynex-logo.svg",
    "email": COMPANY["email"],
    "telephone": COMPANY["phone"],
    "slogan": "Trusted Connection",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": COMPANY["street"],
        "addressLocality": COMPANY["city"],
        "addressCountry": "VN",
    },
    "areaServed": "Worldwide",
}


def crumbs(*items: tuple[str, str]) -> dict:
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE_URL + u} for i, (n, u) in enumerate(items)
        ],
    }


# ----------------------------------------------------------------------------- pages
def home() -> str:
    hero = brand_image("hero-cnc-lathe.jpg", "dynex-hero-cnc-lathe", 1152)
    bullets = [
        ("From design to your warehouses – one partner, full transparency",
         "Từ thiết kế đến kho hàng của bạn – một đối tác duy nhất, minh bạch hoàn toàn"),
        ("We connect global brands with vetted factories in Vietnam and Southeast Asia",
         "Chúng tôi kết nối thương hiệu toàn cầu với các nhà máy đã được thẩm định tại Việt Nam và Đông Nam Á"),
        ("Design, sourcing, QC, production and logistics under one contract",
         "Thiết kế, tìm nguồn hàng, QC, sản xuất và logistics trong một hợp đồng"),
    ]
    lis = "\n".join(f"                  <li>{T('p', en, v)}</li>" for en, v in bullets)
    stats = [
        (COMPANY["factories"], "Partner factories", "Nhà máy đối tác"),
        (COMPANY["years"], "Years of sourcing experience", "Năm kinh nghiệm tìm nguồn hàng"),
        ("5", "Product categories", "Nhóm sản phẩm"),
        ("1", "Single point of contact", "Đầu mối liên hệ duy nhất"),
    ]
    stat_html = "\n".join(
        f'''              <div class="experience-counter">
                <div class="counter-values">{n}<small{vi(v)}>{en}</small></div>
              </div>''' for n, en, v in stats
    )
    out = [f"""  <div class="cnc-hero cnc-hero--with-image">
  <div class="container">
    <div class="image-container">
      <div class="image">
        {img(hero, "CNC lathe machining a precision steel shaft at a partner factory", "Máy tiện CNC gia công trục thép chính xác tại nhà máy đối tác", 'fetchpriority="high" id="hero-img"')}
      </div>
    </div>
    <div class="content">
      <div class="wrap">
        <div class="wrap2">
          <div class="dark-wrap">
            {label("Sourcing · Quality · Logistics · Design", "Tìm nguồn hàng · Chất lượng · Logistics · Thiết kế", True)}
            {T("h1", "Your trusted partner – Asia connect", "Đối tác tin cậy – Kết nối châu Á")}
            <div id="production-panel">
              <div class="prod-body">
                <ul>
{lis}
                </ul>
              </div>
              <a href="/contact/" class="h3d-button h3d-button--primary h3d-button--l"{vi("Yêu cầu báo giá")}>Request a Quote</a>
              <a href="/services/" class="h3d-button h3d-button--grey-outline h3d-button--production"{vi("Khám phá dịch vụ")}>Explore Services</a>
              <small class="after-button-subtitle">
                {LOCK}
                {T("span", "Your designs stay confidential, with NDA on request", "Thiết kế của bạn được bảo mật, ký NDA nếu bạn yêu cầu")}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>"""]

    # What we do -> template "Our manufacturing capabilities" cards
    # Card text is the customer's home-page copy, word for word
    home_text = {
        "sourcing-qa": ("Factory search, audits and supplier qualification. In-production and pre-shipment inspection with photo reports.",
                        "Tìm kiếm nhà máy, đánh giá và thẩm định nhà cung cấp. Kiểm tra trong sản xuất và trước khi xuất hàng, có báo cáo hình ảnh."),
        "logistics": ("Multi-supplier consolidation, booking, export documents and shipment tracking to your warehouses.",
                      "Gom hàng nhiều nhà cung cấp, đặt booking, chứng từ xuất khẩu và theo dõi lô hàng đến kho của bạn."),
        "product-design": ("New designs to your brief, plus value engineering of existing items for better quality and lower cost.",
                           "Thiết kế mới theo yêu cầu của bạn, đồng thời cải tiến sản phẩm hiện có để tăng chất lượng và giảm chi phí."),
        "oem-odm": ("Build to your drawings and brand (OEM), or choose from DYNEX-developed designs under your label (ODM).",
                    "Sản xuất theo bản vẽ và thương hiệu của bạn (OEM), hoặc chọn mẫu do DYNEX phát triển để gắn nhãn của bạn (ODM)."),
    }
    cards = []
    for slug, im, en, v, tag, tag_vi, short, short_vi in SERVICES:
        url = brand_image(f"{im.removeprefix('dynex-')}.jpg", im, 960)
        body_en, body_vi = home_text[slug]
        cards.append(f"""  <div class="card">
    <a href="/services/#{slug}" class="u-anchor-overlay" tabindex="-1" aria-hidden="true"{vi(v)}>{en}</a>
    {img(url, "", "")}
    <div class="text">
      {T("div", en, v, ' class="title" role="heading" aria-level="3"')}
      {T("p", body_en, body_vi, ' class="body-text"')}
      <a href="/services/#{slug}" class="u-text-strong"{vi("Tìm hiểu thêm →")}>Learn more →</a>
    </div>
  </div>""")
    out.append(section("dynex-in-numbers", f"""          <div class="homev2__experience">
            {T("div", "DYNEX in numbers", "DYNEX qua những con số", ' class="experience-title" role="heading" aria-level="2"')}
            <div class="experience-counters">
{stat_html}
            </div>
          </div>"""))
    out.append(section("services", f"""            <div class="section__lead">
{label("What we do", "Chúng tôi làm gì")}
{T("h2", "Four services, one accountable partner", "Bốn dịch vụ, một đối tác chịu trách nhiệm")}
  {T("p", "Use one service or all four. Our team follows your product from idea to delivery, with clear reports at every step.", "Dùng một dịch vụ hoặc cả bốn. Đội ngũ của chúng tôi theo sát sản phẩm của bạn từ ý tưởng đến giao hàng, với báo cáo rõ ràng ở mỗi bước.")}
            </div>
  <div class="content-cards content-cards--capabilities">
{chr(10).join(cards)}
</div>"""))

    steps = [
        ("Idea / Drawing", "Ý tưởng / Bản vẽ", "You share the product, spec or sample.", "Bạn gửi sản phẩm, thông số hoặc mẫu."),
        ("Design &amp; Improve", "Thiết kế &amp; Cải tiến", "Drawings, prototypes and cost optimization.", "Bản vẽ, mẫu thử và tối ưu chi phí."),
        ("Factory Sourcing", "Tìm nhà máy", "Audit, quotation and supplier selection.", "Đánh giá, báo giá và chọn nhà cung cấp."),
        ("Production", "Sản xuất", "OEM/ODM production with order follow-up.", "Sản xuất OEM/ODM, theo dõi đơn hàng."),
        ("Quality Control", "Kiểm soát chất lượng", "In-production and pre-shipment inspection.", "Kiểm tra trong sản xuất và trước khi xuất hàng."),
        ("Logistics", "Logistics", "Consolidation, export and delivery to your door.", "Gom hàng, xuất khẩu và giao đến tận nơi."),
    ]
    # Template isometric icons (same family as its "inspection standards" cards).
    # The truck only exists in green, so it is recoloured to the family's blue palette.
    icons = ["dimensions_blue", "A_B_side_blue", "network_blue", "file_standards_2_blue", "quality_control_blue", "green_truck_emissions"]
    green_to_blue = {"#02B900": "#0071E3", "#90E88B": "#9EC9F4", "#D9F9D7": "#E6F1FC"}
    (WEB / "assets/img/icons").mkdir(parents=True, exist_ok=True)
    cards_html = []
    for n, ((t, tv, d, dv), icon) in enumerate(zip(steps, icons), 1):
        svg = (BRAND / "template-icons" / f"{icon}.svg").read_text()
        for g, b in green_to_blue.items():
            svg = svg.replace(g, b)
        name = f"process-step-{n}.svg"
        (WEB / "assets/img/icons" / name).write_text(svg)
        w, h = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', svg).groups()
        cards_html.append(f"""    <div class="card" role="listitem">
      <img alt="" src="/assets/img/icons/{name}" width="{w}" height="{h}" loading="lazy" decoding="async">
      <div class="text">
        {T("div", f"{n}. {t}", f"{n}. {tv}", ' class="title" role="heading" aria-level="3"')}
        {T("div", d, dv, ' class="subtitle"')}
      </div>
    </div>""")
    # How we work -> template "Content Cards / left-aligned" (icon cards, 3 per row)
    out.append(section("process", f"""            <div class="section__lead">
{label("How we work", "Cách chúng tôi làm việc")}
{T("h2", "From idea to your warehouses in six steps", "Từ ý tưởng đến kho hàng của bạn trong sáu bước")}
            </div>
  <div class="content-cards content-cards--left-aligned" role="list">
{chr(10).join(cards_html)}
  </div>""", "section--background-gray"))

    # Products -> template "Specialist industries" cards
    pcards = []
    for im, en, v, d, dv in PRODUCTS:
        url = brand_image(f"{im.removeprefix('dynex-')}.jpg", im, 960)
        pcards.append(f"""  <div class="card">
    {img(url, html.unescape(en) + " products", "")}
    <div class="text">
      {T("div", en, v, ' class="title" role="heading" aria-level="3"')}
      <span class="body-text">
  {T("p", d, dv)}
      </span>
    </div>
  </div>""")
    out.append(section("products", f"""            <div class="section__lead">
{label("Products", "Sản phẩm")}
{T("h2", "Categories we know inside out", "Những nhóm hàng chúng tôi nắm rõ")}
            </div>
  <div class="content-cards content-cards--capabilities content-cards--products">
{chr(10).join(pcards)}
</div>"""))

    # Why DYNEX -> template "Instant, online quotes" (text + list + image, grey band)
    reasons = [
        ("On the ground in Southeast Asia", "Có mặt tại Đông Nam Á", "Our team is at the factory, not behind a screen – direct control over every order.", "Đội ngũ của chúng tôi có mặt tại nhà máy, không chỉ làm việc qua màn hình – kiểm soát trực tiếp từng đơn hàng."),
        ("We understand global buyers", "Hiểu khách hàng quốc tế", "Hands-on experience with international requirements, standards and ways of working.", "Kinh nghiệm thực tế với yêu cầu, tiêu chuẩn và cách làm việc của thị trường quốc tế."),
        ("One-stop, one contact", "Một cửa, một đầu mối", "Design, sourcing, QC, production and logistics under one contract.", "Thiết kế, tìm nguồn hàng, QC, sản xuất và logistics trong một hợp đồng."),
        ("Transparent by default", "Minh bạch mặc định", "Clear pricing, photo reports and real-time order status.", "Giá rõ ràng, báo cáo bằng hình ảnh và tình trạng đơn hàng theo thời gian thực."),
    ]
    rl = "\n".join(
        f"        <li>{T('p', f'<strong>{a}</strong><br>{c}', f'<strong>{b}</strong><br>{d}')}</li>" for a, b, c, d in reasons
    )
    plant = brand_image("why-fabrication-hall.jpg", "dynex-partner-factory", 1280, (16, 9))
    out.append(section("quality", f"""  <div class="content-image-with-text content-image-with-text--thirds-image-right">
  <div class="text">
  <p><em{vi("Vì sao chọn DYNEX")}>Why DYNEX</em></p>
{T("h2", "On the ground in Asia. Aligned with your standards.", "Có mặt tại châu Á. Theo đúng chuẩn của bạn.")}
  <ul>
{rl}
  </ul>
      <a href="/about/" class="h3d-button--link-with-arrow"><span{vi("Về DYNEX")}>About DYNEX</span>{ARROW}</a>
  </div>
  <div class="image ">
      {img(plant, "Fabrication hall with equipment and workers", "Xưởng chế tạo với thiết bị và công nhân")}
  </div>
</div>""", "section--background-gray"))

    # Transparent quality -> template "The production process explained" (light-blue card, text + link + image)
    qc = brand_image("qc-caliper.jpg", "dynex-qc-report", 1280, (16, 9))
    out.append(section("quality-reports", f"""  <div class="content-image-with-text--cta-block">
  <div class="content">
    <div class="rich-text">
      <div class="">
{label("Transparent quality", "Chất lượng minh bạch")}
{T("h2", "<strong>See exactly what you get before it ships</strong>", "<strong>Thấy rõ hàng hóa của bạn trước khi xuất</strong>")}
  {T("p", "Every order comes with photo-based inspection reports. Issues are followed up until closed, and suppliers are rated on a scorecard.", "Mỗi đơn hàng đều có báo cáo kiểm tra bằng hình ảnh. Các vấn đề được theo dõi đến khi khép lại, và nhà cung cấp được chấm điểm bằng scorecard.")}
      </div>
    </div>
      <a href="/contact/" class="h3d-button--link-with-arrow"><span{vi("Yêu cầu báo cáo QC mẫu")}>Request a Sample QC Report</span>{ARROW}</a>
  </div>
  <div class="image">
      {img(qc, "Measuring a machined part with a digital caliper", "Đo chi tiết gia công bằng thước cặp điện tử")}
  </div>
</div>"""))

    # Motto -> template "Parts in 1 day" (text left, image right)
    lineup = brand_image("motto-port.jpg", "dynex-product-lineup", 1152)
    out.append(section("motto", f"""  <div class="image-with-text ">
  <div class="content content-text ">
{label("Our motto", "Phương châm của chúng tôi")}
{T("h2", "<strong>Young · Dynamic · Hardworking · Loyal · Transparent</strong>", "<strong>Trẻ · Năng động · Chịu khó · Trung thành · Minh bạch</strong>")}
  {T("p", "DYNEX = <strong>Dynamis</strong> (power) + <strong>Nexus</strong> (connection): the power of connection between Southeast Asian makers and global brands.", "DYNEX = <strong>Dynamis</strong> (sức mạnh) + <strong>Nexus</strong> (kết nối): sức mạnh kết nối giữa nhà sản xuất Đông Nam Á và thương hiệu toàn cầu.")}
  </div>
  <div class="image">
    {img(lineup, "Container port with cranes loading cargo ships", "Cảng container với cần cẩu bốc xếp tàu hàng")}
  </div>
</div>"""))

    out.append(cta_dark("Have a product idea or drawing? Send it to us.", "Bạn có ý tưởng hoặc bản vẽ sản phẩm? Hãy gửi cho chúng tôi.", "Request a Quote", "Yêu cầu báo giá", "/contact/"))

    ld = [
        ORG,
        {"@context": "https://schema.org", "@type": "WebSite", "@id": f"{SITE_URL}/#website", "url": SITE_URL + "/", "name": "DYNEX",
         "inLanguage": ["en", "vi"], "publisher": {"@id": f"{SITE_URL}/#organization"}},
        {"@context": "https://schema.org", "@type": "ItemList", "name": "DYNEX services",
         "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": f"{SITE_URL}/services/#{s[0]}", "name": html.unescape(s[2])} for i, s in enumerate(SERVICES)]},
    ]
    return page("/", "/", "DYNEX – Sourcing & Manufacturing Partner in Southeast Asia",
                "DYNEX – Đối tác tìm nguồn hàng & sản xuất tại Đông Nam Á",
                "Sourcing, quality control, logistics and product design in Vietnam and Southeast Asia. One accountable partner from your drawing to your warehouses.",
                "\n".join(out), ld)


def about() -> str:
    hero = brand_image("about-factory-floor.jpg", "dynex-about-hero", 1280, (16, 9))
    who = brand_image("who-molding-plant.jpg", "dynex-who-we-are", 1280, (16, 9))
    out = [f"""  <div class="cnc-hero cnc-hero--with-image">
  <div class="container">
    <div class="image-container">
      <div class="image">
        {img(hero, "Factory floor with machines and marked walkways", "Xưởng sản xuất với máy móc và lối đi được kẻ vạch", 'fetchpriority="high" id="hero-img"')}
      </div>
    </div>
    <div class="content">
      <div class="wrap wrap--with-logos">
        <div class="wrap2">
          <div class="dark-wrap">
            {T("h1", "About DYNEX", "Về DYNEX")}
  {T("p", "The power of connection between Southeast Asian makers and global brands. DYNEX is a sourcing and quality partner based in Ho Chi Minh City, serving buyers worldwide.", "Sức mạnh kết nối giữa nhà sản xuất Đông Nam Á và thương hiệu toàn cầu. DYNEX là đối tác tìm nguồn hàng và chất lượng có trụ sở tại TP. Hồ Chí Minh, phục vụ khách hàng trên toàn thế giới.")}
              <small class="after-button-subtitle">
                {LOCK}
            {T("span", "Your designs stay confidential, with NDA on request", "Thiết kế của bạn được bảo mật, ký NDA nếu bạn yêu cầu")}
              </small>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>"""]
    out.append(section("who-we-are", f"""  <div class="image-with-text ">
  <div class="content content-text ">
{T("h2", "Who we are", "Chúng tôi là ai")}
  {T("p", "DYNEX finds and introduces the right factories to international buyers, joins price negotiation when the buyer wants us to, follows each order and pushes for on-time delivery. We also carry out inline and pre-shipment quality control, so you see the real condition of your goods before they ship.", "DYNEX tìm và giới thiệu nhà máy phù hợp cho khách hàng quốc tế, tham gia đàm phán giá khi khách hàng muốn, theo dõi từng đơn hàng và thúc đẩy giao hàng đúng hạn. Chúng tôi cũng kiểm tra chất lượng trong chuyền và trước khi xuất, để bạn thấy tình trạng thật của hàng hóa trước khi giao.")}
  {T("p", f"Our team brings {COMPANY['years']} years of hands-on experience sourcing for global buyers.", f"Đội ngũ của chúng tôi có {COMPANY['years']} năm kinh nghiệm tìm nguồn hàng cho khách hàng toàn cầu.")}
  </div>
  <div class="image">
    {img(who, "Plastics factory with injection molding machines", "Nhà máy nhựa với các máy ép phun")}
  </div>
</div>"""))

    logo_card = "/assets/img/dynex-name-card.svg"
    IMAGES[logo_card] = (1152, 864)
    out.append(section("our-name", f"""  <div class="image-with-text  content-image-with-text--right ">
  <div class="content content-text  content-text--right ">
{T("h2", "What does the name mean?", "Tên DYNEX có ý nghĩa gì?")}
  {T("p", "<strong>DYN</strong>amis + <strong>N</strong>EXus. <strong>Dynamis</strong> (Greek) means power and capability. <strong>Nexus</strong> (Latin) means connection. The final X is the point where the two cross: the blue stroke is connection, the orange arrow is growth.", "<strong>DYN</strong>amis + <strong>N</strong>EXus. <strong>Dynamis</strong> (tiếng Hy Lạp) nghĩa là sức mạnh và năng lực. <strong>Nexus</strong> (tiếng Latin) nghĩa là kết nối. Chữ X cuối là điểm giao nhau của cả hai: nét xanh là kết nối, mũi tên cam là tăng trưởng.")}
  </div>
  <div class="image">
    {img(logo_card, "DYNEX logo: a blue stroke for connection crossed by an orange arrow for growth", "Logo DYNEX: nét xanh là kết nối, mũi tên cam là tăng trưởng")}
  </div>
</div>"""))

    lines = [
        ("We find and qualify the right factories, follow orders and run inline and pre-shipment QC.", "Chúng tôi tìm và thẩm định nhà máy phù hợp, theo dõi đơn hàng, kiểm tra trong chuyền và trước khi xuất."),
        ("Consolidation, booking, documents and tracking to your destination.", "Gom hàng, booking, chứng từ và theo dõi lô hàng đến nơi nhận."),
        ("New designs and value engineering for better quality and cost.", "Thiết kế mới và cải tiến để tăng chất lượng, giảm chi phí."),
        ("Production to your drawings, or DYNEX designs under your label.", "Sản xuất theo bản vẽ của bạn, hoặc mẫu DYNEX gắn nhãn của bạn."),
    ]
    cards = []
    for (slug, im, en, v, *_), (d, dv) in zip(SERVICES, lines):
        url = f"/assets/img/{im}.webp"
        cards.append(f"""<div class="content-card content-card--background-grey">
    <div class="content-card__image">
        {img(url, "", "")}
    </div>
  <div class="content-card__body">
        {T("div", en, v, ' class="content-card__title" role="heading" aria-level="3"')}
        <div class="content-card__content">
  {T("p", d, dv)}
        </div>
  </div>
</div>""")
    out.append(section("what-we-do", f"""            <div class="section__lead">
{label("What we do", "Chúng tôi làm gì")}
{T("h2", "<strong>Four lines of business</strong>", "<strong>Bốn mảng hoạt động</strong>")}
            </div>
  <div class="content-cards content-cards--break-tablet">
{chr(10).join(cards)}
  </div>"""))

    values = [
        ("Young", "Trẻ", "Fresh thinking and energy, open to new ways of working.", "Tư duy và năng lượng mới, cởi mở với cách làm mới."),
        ("Dynamic", "Năng động", "We act fast and adapt to what each order needs.", "Hành động nhanh và thích ứng theo từng đơn hàng."),
        ("Hardworking", "Chịu khó", "We go to the factory, check in person and follow through.", "Đến tận nhà máy, kiểm tra tận nơi và theo đến cùng."),
        ("Loyal", "Trung thành", "We stay with our partners and put our clients' interests first.", "Gắn bó với đối tác và đặt lợi ích khách hàng lên trước."),
        ("Transparent", "Minh bạch", "Clear pricing, honest reports and open communication.", "Giá rõ ràng, báo cáo trung thực và trao đổi cởi mở."),
    ]
    vp = "<br><br>".join(f"<strong>{a}.</strong> {c}" for a, _, c, _ in values)
    vpv = "<br><br>".join(f"<strong>{b}.</strong> {d}" for _, b, _, d in values)
    out.append(section("values", f"""  <div class="">
    <div class="section">
      <div class="content-text">
{label("Our values", "Giá trị của chúng tôi")}
{T("h2", "Young · Dynamic · Hardworking · Loyal · Transparent", "Trẻ · Năng động · Chịu khó · Trung thành · Minh bạch")}
  {T("p", vp, vpv)}
      </div>
    </div>
  </div>"""))
    out.append(cta_dark("Let's talk about your next product.", "Hãy trao đổi về sản phẩm tiếp theo của bạn.", "Contact Us", "Liên hệ chúng tôi", "/contact/"))
    ld = [ORG, {"@context": "https://schema.org", "@type": "AboutPage", "url": SITE_URL + "/about/", "name": "About DYNEX",
                "about": {"@id": f"{SITE_URL}/#organization"}}, crumbs(("Home", "/"), ("About", "/about/"))]
    return page("/about/", "/about/", "About DYNEX – Sourcing & Quality Partner in Vietnam", "Giới thiệu – DYNEX",
                "DYNEX is a sourcing and quality partner in Ho Chi Minh City. We find the right factories, follow every order and inspect goods before they ship.",
                "\n".join(out), ld)


SERVICE_DETAIL = {
    "sourcing-qa": ([
        ("Find new factories for your product in Vietnam and Southeast Asia", "Tìm nhà máy mới cho sản phẩm của bạn tại Việt Nam và Đông Nam Á"),
        ("Audit and qualify suppliers: capacity, equipment, quality system and working conditions", "Đánh giá và thẩm định nhà cung cấp: năng lực, thiết bị, hệ thống chất lượng và điều kiện làm việc"),
        ("Collect and compare quotations, and join price negotiation when you want us to", "Thu thập, so sánh báo giá và tham gia đàm phán giá khi bạn muốn"),
        ("Arrange samples, pre-production approval and trial runs", "Tổ chức làm mẫu, duyệt mẫu trước sản xuất và chạy thử"),
        ("Follow every order: schedule, progress updates and on-time delivery", "Theo dõi từng đơn hàng: tiến độ, cập nhật tình hình và giao hàng đúng hạn"),
        ("In-production and pre-shipment inspection with photo reports, and testing arranged to your standards", "Kiểm tra trong sản xuất và trước khi xuất hàng, có báo cáo hình ảnh, và thử nghiệm theo tiêu chuẩn của bạn"),
        ("Supplier scorecards, with issues followed up until closed", "Bảng điểm nhà cung cấp, theo dõi vấn đề đến khi khép lại"),
    ], ("Factory shortlist · audit report · quotation comparison · inspection photo report", "Danh sách nhà máy · báo cáo đánh giá · bảng so sánh báo giá · báo cáo kiểm tra bằng hình ảnh")),
    "logistics": ([
        ("Consolidate goods from several suppliers into one shipment", "Gom hàng từ nhiều nhà cung cấp thành một lô hàng"),
        ("Book sea freight (FCL / LCL) or air freight", "Đặt booking vận chuyển đường biển (FCL / LCL) hoặc đường hàng không"),
        ("Prepare export documents: commercial invoice, packing list and others as required", "Chuẩn bị chứng từ xuất khẩu: hóa đơn thương mại, packing list và các giấy tờ khác theo yêu cầu"),
        ("Support export customs clearance in Vietnam", "Hỗ trợ thủ tục hải quan xuất khẩu tại Việt Nam"),
        ("Packing, carton marking and labeling to your requirements", "Đóng gói, ký hiệu thùng và dán nhãn theo yêu cầu của bạn"),
        ("Quote by EXW, FOB or delivered terms, whichever suits you", "Báo giá theo EXW, FOB hoặc giao tận nơi, tùy bạn chọn"),
        ("Track the shipment and update you until it arrives", "Theo dõi lô hàng và cập nhật cho bạn đến khi hàng đến nơi"),
    ], ("Booking confirmation · complete document set · shipment tracking updates", "Xác nhận booking · bộ chứng từ đầy đủ · cập nhật theo dõi lô hàng")),
    "product-design": ([
        ("Turn your idea, sketch or sample into 2D and 3D drawings", "Biến ý tưởng, phác thảo hoặc mẫu của bạn thành bản vẽ 2D và 3D"),
        ("Design to your brief: function, size, material and target cost", "Thiết kế theo yêu cầu: công năng, kích thước, vật liệu và giá mục tiêu"),
        ("Make prototypes and samples, with design review before production", "Làm mẫu thử và mẫu, rà soát thiết kế trước khi sản xuất"),
        ("Value engineering: lower cost without lowering rated performance", "Cải tiến giá trị: giảm chi phí mà không giảm hiệu năng định mức"),
        ("Suggest alternative materials and processes that are easier to make", "Đề xuất vật liệu và quy trình thay thế dễ sản xuất hơn"),
        ("Mold and tooling design, and review of existing molds", "Thiết kế khuôn, dụng cụ và rà soát khuôn hiện có"),
        ("Packaging and label design", "Thiết kế bao bì và nhãn"),
    ], ("Drawings and 3D files · samples · cost-saving proposal", "Bản vẽ và file 3D · mẫu · đề xuất tiết kiệm chi phí")),
    "oem-odm": ([
        ("OEM: we produce to your drawings, specifications and brand", "OEM: chúng tôi sản xuất theo bản vẽ, thông số và thương hiệu của bạn"),
        ("ODM: choose a DYNEX-developed design and put your label on it", "ODM: chọn mẫu do DYNEX phát triển và gắn nhãn của bạn"),
        ("Develop to your request, or use one-point sourcing for items you already have", "Phát triển theo yêu cầu của bạn, hoặc tìm nguồn một đầu mối cho sản phẩm bạn đã có"),
        ("Match each product to the right factory", "Chọn đúng nhà máy cho từng sản phẩm"),
        ("Build and manage molds and fixtures", "Chế tạo và quản lý khuôn, đồ gá"),
        ("Custom branding: logo, packaging, labels and manuals", "Thương hiệu riêng: logo, bao bì, nhãn và hướng dẫn sử dụng"),
        ("Pilot run, then mass production with order follow-up", "Chạy thử, sau đó sản xuất hàng loạt có theo dõi đơn hàng"),
        ("Your designs stay confidential, with NDA on request", "Thiết kế của bạn được bảo mật, ký NDA nếu bạn yêu cầu"),
    ], ("Finished goods under your label · full production and inspection records", "Hàng hoàn chỉnh mang nhãn của bạn · hồ sơ sản xuất và kiểm tra đầy đủ")),
}


def services() -> str:
    out = [f"""  <div class="section--dark-grey">
    <div class="section section--extra-large">
      <div class="content">
        {T("p", "Services", "Dịch vụ", ' class="u-text-subtle-on-black"')}
        {T("h1", "Four services, one accountable partner", "Bốn dịch vụ, một đối tác chịu trách nhiệm", ' style="max-width: 715px; margin-top: 12px"')}
        <div class="cta-subtitle">
          {T("p", "Use one service or all four. Our team follows your product from idea to delivery, with clear reports at every step.", "Dùng một dịch vụ hoặc cả bốn. Đội ngũ của chúng tôi theo sát sản phẩm của bạn từ ý tưởng đến giao hàng, với báo cáo rõ ràng ở mỗi bước.")}
        </div>
      </div>
    </div>
  </div>"""]
    for i, (slug, im, en, v, tag, tag_vi, *_rest) in enumerate(SERVICES):
        items, recv = SERVICE_DETAIL[slug]
        right = i % 2 == 1
        wrap = 'image-with-text  content-image-with-text--right ' if right else 'image-with-text '
        txt = 'content content-text  content-text--right ' if right else 'content content-text '
        lis = "\n".join(f"    <li>{T('p', a, b)}</li>" for a, b in items)
        out.append(section(slug, f"""  <div class="{wrap}">
  <div class="{txt}">
{T("h2", f"0{i + 1} · {en}", f"0{i + 1} · {v}")}
  {T("p", tag, tag_vi)}
  <p><strong{vi("Chúng tôi có thể làm gì")}>What we can do</strong></p>
  <ul>
{lis}
  </ul>
  {T("p", f"<strong>You receive:</strong> {recv[0]}", f"<strong>Bạn nhận được:</strong> {recv[1]}")}
  </div>
  <div class="image">
    {img(f"/assets/img/{im}.webp", html.unescape(en), "")}
  </div>
</div>"""))
    out.append(cta_dark("Not sure which service you need?", "Bạn chưa chắc cần dịch vụ nào?",
                        "Get a Quote", "Nhận báo giá", "/contact/",
                        "Tell us about your product. We will suggest the right starting point.",
                        "Hãy cho chúng tôi biết về sản phẩm của bạn. Chúng tôi sẽ đề xuất điểm bắt đầu phù hợp."))
    ld = [ORG, crumbs(("Home", "/"), ("Services", "/services/"))] + [
        {"@context": "https://schema.org", "@type": "Service", "name": html.unescape(s[2]), "description": s[4],
         "url": f"{SITE_URL}/services/#{s[0]}", "provider": {"@id": f"{SITE_URL}/#organization"}, "areaServed": "Worldwide"}
        for s in SERVICES
    ]
    return page("/services/", "/services/", "Services – Sourcing, QC, Logistics & OEM | DYNEX", "Dịch vụ – DYNEX",
                "Sourcing and quality assurance, logistics, product design and OEM/ODM production in Vietnam. Use one service or all four, with clear reports at every step.",
                "\n".join(out), ld)


def contact() -> str:
    office = brand_image("contact-hcmc.jpg", "dynex-contact-office", 1280, (16, 9))
    opts = "\n".join(f'          <option value="{en}"{vi(v)}>{en}</option>' for _, en, v, _, _ in PRODUCTS) + f'\n          <option value="Other"{vi("Khác")}>Other</option>'

    def field(fid: str, en: str, v: str, control: str, req: bool = False) -> str:
        star = '<span class="support-form__required" aria-hidden="true">*</span>' if req else ""
        return f"""    <div class="form-group">
      <label for="rfq-{fid}">{T("span", en, v)}{star}</label>
      {control}
    </div>"""

    form = f"""<div class="support-form">
  <form class="support-form__form" id="rfq" name="rfq" method="POST" action="/api/rfq" enctype="multipart/form-data">
{field("name", "Full name", "Họ và tên", '<input class="input" type="text" id="rfq-name" name="name" autocomplete="name" required>', True)}
{field("company", "Company", "Công ty", '<input class="input" type="text" id="rfq-company" name="company" autocomplete="organization">')}
{field("email", "Work email", "Email công việc", '<input class="input" type="email" id="rfq-email" name="email" autocomplete="email" required>', True)}
{field("category", "Product category", "Nhóm sản phẩm", f'<select class="input h3d-input h3d-input--l" id="rfq-category" name="category">{chr(10)}{opts}{chr(10)}      </select>')}
{field("quantity", "Estimated quantity", "Số lượng dự kiến", '<input class="input" type="text" id="rfq-quantity" name="quantity" inputmode="numeric">')}
{field("price", "Target price (USD)", "Giá mục tiêu (USD)", '<input class="input" type="text" id="rfq-price" name="target_price" inputmode="decimal">')}
{field("file", "Upload drawing or spec (PDF, STEP, DWG)", "Tải lên bản vẽ hoặc thông số (PDF, STEP, DWG)", '<input class="input" type="file" id="rfq-file" name="file" accept=".pdf,.step,.stp,.dwg,.dxf,.jpg,.jpeg,.png">')}
{field("details", "Project details", "Chi tiết dự án", '<textarea class="input support-form__message" id="rfq-details" name="details" rows="4" required></textarea>', True)}
    <div class="support-form__hp" aria-hidden="true">
      <label><span{vi("Để trống ô này")}>Leave this field empty</span>
        <input type="text" name="company_website" tabindex="-1" autocomplete="off">
      </label>
    </div>
    <div class="h3d-button-group">
      <button type="submit" class="h3d-button h3d-button--primary support-form__button">
        {T("span", "Send Request", "Gửi yêu cầu", ' class="support-form__btn-label"')}
      </button>
    </div>
  </form>
</div>"""

    body = f"""  <div class="section--dark-grey">
    <div class="section section--extra-large">
      <div class="content">
        {label("Contact", "Liên hệ", True)}
        {T("h1", "Have a product idea or drawing?", "Bạn có ý tưởng hoặc bản vẽ sản phẩm?", ' style="max-width: 715px; margin-top: 12px"')}
        <div class="cta-subtitle">
          {T("p", f"Send it to us. Our team will review your request and reply within {COMPANY['reply_hours']} hours.", f"Hãy gửi cho chúng tôi. Đội ngũ sẽ xem xét yêu cầu và phản hồi trong vòng {COMPANY['reply_hours']} giờ.")}
        </div>
        <div class="u-margin-top-2">
          <a href="#get-a-quote" class="h3d-button h3d-button--l h3d-button--primary"{vi("Nhận báo giá")}>Get a quote</a>
        </div>
      </div>
    </div>
  </div>
  <div class="section section--extra-large">
    <div class="content-image-with-text content-image-with-text--left content-image-with-text--mobile office-location">
      <div class="content-image-with-text__content">
        <h2 class="contact-details__city">
          {T("span", "Ho Chi Minh City", "TP. Hồ Chí Minh")}
        </h2>
        <h2 class="contact-details__country">
          {T("span", "Vietnam", "Việt Nam")}
        </h2>
        <div class="contact-details">
          <div class="contact-details__phone-line">
            <h4 class="contact-details__title u-margin-bottom-2">
              {T("span", "Phone / WhatsApp", "Điện thoại / WhatsApp")}
            </h4>
            <p class="util-text-large"><a href="tel:{COMPANY['phone_href']}">{COMPANY['phone']}</a></p>
            <p class="util-text-large"><a href="mailto:{COMPANY['email']}">{COMPANY['email']}</a></p>
            {T("p", f"Reply within {COMPANY['reply_hours']} hours (GMT+7)", f"Phản hồi trong vòng {COMPANY['reply_hours']} giờ (GMT+7)", ' class="util-text-large"')}
          </div>
          <div class="contact-details__office-address">
            <h4 class="contact-details__title u-margin-bottom-2">
              {T("span", "Office", "Văn phòng")}
            </h4>
            <address>
            <p class="util-text-large">{COMPANY['street']}</p>
            {T("p", COMPANY['city'], "TP. Hồ Chí Minh", ' class="util-text-large"')}
            {T("p", COMPANY['country'], "Việt Nam", ' class="util-text-large"')}
            </address>
          </div>
        </div>
      </div>
      <div class="content-image-with-text__image-container content-image-with-text__image-container--right">
        {img(office, "Ho Chi Minh City skyline along the Saigon River", "Đường chân trời TP. Hồ Chí Minh bên sông Sài Gòn", 'loading="lazy" decoding="async" class="content-image-with-text__image"')}
        <span class="content-image-with-text__image-label content-image-with-text__image-label--landscape">
          {T("span", "Ho Chi Minh City, VN", "TP. Hồ Chí Minh, VN")}
        </span>
      </div>
    </div>
  </div>
  <div class="section section--extra-large phone-numbers-flex-column" id="get-a-quote">
    <div class="section__lead">
      {T("h2", "Get a quote", "Nhận báo giá")}
      {T("p", "Tell us what you want to make. A drawing, a sample photo or a link is enough to start.", "Cho chúng tôi biết bạn muốn sản xuất gì. Một bản vẽ, ảnh mẫu hoặc đường dẫn là đủ để bắt đầu.")}
    </div>
{form}
  </div>"""
    ld = [ORG, {"@context": "https://schema.org", "@type": "ContactPage", "url": SITE_URL + "/contact/", "name": "Contact DYNEX",
                "about": {"@id": f"{SITE_URL}/#organization"}}, crumbs(("Home", "/"), ("Contact", "/contact/"))]
    return page("/contact/", "/contact/", "Contact DYNEX – Request a Quote", "Liên hệ – DYNEX",
                f"Send DYNEX your product idea, drawing or sample photo. Our team in Ho Chi Minh City reviews every request and replies within {COMPANY['reply_hours']} hours.",
                body, ld)


def thank_you() -> str:
    body = f"""  <div class="section--dark-grey">
    <div class="section section--extra-large">
      <div class="content">
        {T("h1", "Thank you!", "Cảm ơn bạn!", ' style="max-width: 715px; margin-top: 12px"')}
        <div class="cta-subtitle">
          {T("p", "We received your request and will reply by email soon.", "Chúng tôi đã nhận được yêu cầu và sẽ phản hồi qua email sớm.")}
        </div>
        <div class="u-margin-top-2">
          <a href="/" class="h3d-button h3d-button--l h3d-button--primary"{vi("Về trang chủ")}>Back to home</a>
        </div>
      </div>
    </div>
  </div>"""
    return page("/thank-you/", "", "Thank you – DYNEX", "Cảm ơn – DYNEX",
                "Thank you for contacting DYNEX. We received your request and will reply by email soon.", body, [ORG], robots="noindex, follow")


def not_found() -> str:
    body = f"""  <div class="section--dark-grey">
    <div class="section section--extra-large">
      <div class="content">
        <p class="u-text-subtle-on-black">404</p>
        {T("h1", "Page not found", "Không tìm thấy trang", ' style="max-width: 715px; margin-top: 12px"')}
        <div class="cta-subtitle">
          {T("p", "The page you are looking for does not exist or has moved.", "Trang bạn tìm không tồn tại hoặc đã được chuyển.")}
        </div>
      </div>
    </div>
  </div>
{cta_dark("Looking for a sourcing partner in Southeast Asia?", "Bạn đang tìm đối tác tìm nguồn hàng tại Đông Nam Á?", "Back to home", "Về trang chủ", "/")}"""
    return page("/404.html", "", "Page not found – DYNEX", "Không tìm thấy trang – DYNEX",
                "This page does not exist. Visit the DYNEX home page for sourcing, quality control and logistics in Vietnam.", body, [ORG], robots="noindex, follow")


# ----------------------------------------------------------------------------- static extras
def write_static() -> None:
    # Hand-written sources live in scripts/web-src/ so a rebuild always reproduces them
    src = ROOT / "scripts/web-src"
    shutil.copy2(src / "main.js", WEB / "assets/js/main.js")
    shutil.copy2(src / "dynex.css", WEB / "assets/css/dynex.css")
    shutil.copy2(src / "dynex-theme.css", WEB / "assets/css/dynex-theme.css")  # node scripts/build-theme-css.mjs
    a = WEB / "assets/img"
    (a / "dynex-logo.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{LOGO_W}" height="90" viewBox="0 0 {LOGO_W} 90">{LOGO_PATHS.format(fill="#0E1B2C")}</svg>\n'
    )
    # Name card for "What does the name mean?": the logo on the template's light card grey
    (a / "dynex-name-card.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" width="1152" height="864" viewBox="0 0 1152 864">'
        '<rect width="1152" height="864" fill="#F7F7F7"/>'
        f'<g transform="translate({(1152 - 2 * LOGO_W) // 2},327) scale(2)">{LOGO_PATHS.format(fill="#000000")}</g></svg>\n'
    )
    shutil.copy2(BRAND / "favicon.svg", a / "favicon.svg")
    for p in ("android-icon-192x192.png",):
        shutil.copy2(BRAND / p, a / p)
    # Open Graph image 1200x630 from the factory-floor photo
    im = Image.open(PHOTOS / "about-factory-floor.jpg").convert("RGB")
    w = im.width
    h = round(w * 630 / 1200)
    top = (im.height - h) // 2
    im.crop((0, top, w, top + h)).resize((1200, 630), Image.LANCZOS).save(a / "dynex-og.jpg", "JPEG", quality=85, optimize=True)

    (WEB / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}/sitemap.xml\n")
    urls = [("/", "1.0"), ("/about/", "0.8"), ("/services/", "0.9"), ("/contact/", "0.8")]
    (WEB / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{SITE_URL}{u}</loc><lastmod>2026-12-11</lastmod><priority>{p}</priority></url>\n" for u, p in urls)
        + "</urlset>\n"
    )
    (WEB / "site.webmanifest").write_text(json.dumps({
        "name": "DYNEX", "short_name": "DYNEX", "start_url": "/", "display": "browser",
        "background_color": "#000000", "theme_color": "#000000",
        "icons": [{"src": "/assets/img/android-icon-192x192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "/assets/img/favicon.svg", "sizes": "any", "type": "image/svg+xml"}],
    }, indent=2) + "\n")


def main() -> None:
    (WEB / "assets/img").mkdir(parents=True, exist_ok=True)
    write_static()
    pages = {
        "index.html": home(),
        "about/index.html": about(),
        "services/index.html": services(),
        "contact/index.html": contact(),
        "thank-you/index.html": thank_you(),
        "404.html": not_found(),
    }
    for rel, doc in pages.items():
        p = WEB / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(doc)
        print(f"{rel:24} {len(doc):>7} bytes")
    prune_assets()


# Template images/fonts the DYNEX pages and CSS no longer reference (Protolabs content,
# its logo). Template-only CSS selectors that no page uses never load their images.
NEVER_SHIP = {"pl_logo_64px.png"}


def prune_assets() -> None:
    texts = [
        f.read_text(encoding="utf-8", errors="ignore")
        for f in WEB.rglob("*")
        if f.is_file() and f.suffix in {".html", ".css", ".js", ".webmanifest", ".xml", ".txt", ".svg"}
    ]
    blob = "\n".join(texts)
    removed = 0
    for f in sorted((WEB / "assets").rglob("*")):
        if not f.is_file() or f.parent.name in {"css", "js"}:
            continue
        if f.name in NEVER_SHIP or f.name not in blob:
            f.unlink()
            removed += 1
    if removed:
        print(f"pruned {removed} unused asset(s)")


if __name__ == "__main__":
    main()
