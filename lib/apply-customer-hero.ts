import { company } from "@/content/dynex";
import { viAttr } from "./dynex-lang";

const HERO_MARKER = 'class="cnc-hero cnc-hero--with-image"';

const MARK = `<svg width="24" height="22" viewBox="0 0 160 150" aria-hidden="true"><line x1="16" y1="40" x2="112" y2="136" stroke="#2F80C8" stroke-width="27" stroke-linecap="round"/><line x1="16" y1="136" x2="96" y2="56" stroke="#F26B1D" stroke-width="27" stroke-linecap="round"/><polygon points="146,6 72,24 128,80" fill="#F26B1D"/></svg>`;

/** Header from the customer screenshot: cream bar, 6 links, EN|VI, Get a Quote. */
export function customerHeaderHtml() {
  return `<header class="dynex-site">
  <div class="dynex-site__wrap">
    <a class="dynex-site__logo" href="/" aria-label="DYNEX"><span>DYNE</span>${MARK}</a>
    <button class="dynex-site__burger" type="button" aria-label="Menu" onclick="var n=this.parentElement&&this.parentElement.querySelector('.dynex-site__nav');if(n)n.classList.toggle('is-open')">&#9776;</button>
    <nav class="dynex-site__nav" aria-label="Main">
      <a class="dynex-site__navlink" href="/about/"${viAttr("Giới thiệu")}>About</a>
      <a class="dynex-site__navlink" href="/services/"${viAttr("Dịch vụ")}>Services</a>
      <a class="dynex-site__navlink" href="/#products"${viAttr("Sản phẩm")}>Products</a>
      <a class="dynex-site__navlink" href="/#process"${viAttr("Quy trình")}>How We Work</a>
      <a class="dynex-site__navlink" href="/#quality"${viAttr("Chất lượng")}>Quality</a>
      <a class="dynex-site__navlink" href="/contact/"${viAttr("Liên hệ")}>Contact</a>
    </nav>
    <div class="dynex-site__right">
      <span class="dynex-site__lang"><button type="button" data-set="en" class="on" onclick="dynexSetLang('en')">EN</button> | <button type="button" data-set="vi" onclick="dynexSetLang('vi')">VI</button></span>
      <a class="dynex-site__quote" href="/contact/"${viAttr("Nhận báo giá")}>Get a Quote</a>
    </div>
  </div>
</header>`;
}

export const HERO_QC_SRC = "/images/brand/dynex-hero-products.jpg";

/** Hero row. Right column is an isometric product still life — no people. */
export function customerHeroHtml() {
  return `<section class="dynex-hero" aria-label="DYNEX hero">
  <div class="dynex-hero__wrap dynex-hero__row">
    <div class="dynex-hero__txt">
      <p class="dynex-hero__eyebrow"${viAttr("Tìm nguồn hàng · Chất lượng · Logistics · Thiết kế")}>Sourcing · Quality · Logistics · Design</p>
      <h1${viAttr("Đối tác tìm nguồn hàng & sản xuất đáng tin cậy tại Đông Nam Á")}>Your trusted sourcing &amp; manufacturing partner in Southeast Asia</h1>
      <p class="dynex-hero__sub"${viAttr("Từ thiết kế đến kho hàng của bạn – một đối tác duy nhất, minh bạch hoàn toàn. Chúng tôi kết nối thương hiệu toàn cầu với các nhà máy đã được thẩm định tại Việt Nam và Đông Nam Á.")}>From design to your warehouse – one partner, full transparency. We connect global brands with vetted factories in Vietnam and Southeast Asia.</p>
      <div class="dynex-hero__btns">
        <a class="dynex-hero__btn dynex-hero__btn--lg" href="/contact/"${viAttr("Yêu cầu báo giá")}>Request a Quote</a>
        <a class="dynex-hero__btn dynex-hero__btn--ghost" href="/services/"${viAttr("Khám phá dịch vụ")}>Explore Services</a>
      </div>
    </div>
    <div class="dynex-hero__ph"><img src="${HERO_QC_SRC}" alt="Isometric product icons: garden, towing, cargo, molding, and tool design" width="840" height="630" fetchpriority="high" decoding="async" /></div>
  </div>
  <div class="dynex-hero__stats">
    <div class="dynex-hero__wrap dynex-hero__stats-row">
      <div><b>${company.stats.factories}+</b><span${viAttr("Nhà máy đối tác")}>Partner factories</span></div>
      <div><b>${company.stats.years}</b><span${viAttr("Năm kinh nghiệm tìm nguồn hàng")}>Years of sourcing experience</span></div>
      <div><b>5</b><span${viAttr("Nhóm sản phẩm")}>Product categories</span></div>
      <div><b>1</b><span${viAttr("Đầu mối liên hệ duy nhất")}>Single point of contact</span></div>
    </div>
  </div>
</section>`;
}

const SERVICE_CARDS = [
  {
    n: "01",
    href: "/services/sourcing-qa/",
    image: "/images/brand/dynex-service-sourcing.jpg",
    title: "Sourcing & Quality Assurance",
    titleVi: "Tìm nguồn hàng & Đảm bảo chất lượng",
    body: "Factory search, audits and supplier qualification. In-production and pre-shipment inspection with photo reports.",
    bodyVi: "Tìm kiếm nhà máy, đánh giá và thẩm định nhà cung cấp. Kiểm tra trong sản xuất và trước khi xuất hàng, có báo cáo hình ảnh.",
  },
  {
    n: "02",
    href: "/services/logistics/",
    image: "/images/brand/dynex-service-logistics.jpg",
    title: "Logistic Services",
    titleVi: "Dịch vụ Logistics",
    body: "Multi-supplier consolidation, booking, export documents and shipment tracking to your warehouse.",
    bodyVi: "Gom hàng nhiều nhà cung cấp, đặt booking, chứng từ xuất khẩu và theo dõi lô hàng đến kho của bạn.",
  },
  {
    n: "03",
    href: "/services/product-design/",
    image: "/images/brand/dynex-service-design.jpg",
    title: "Product Design & Improvement",
    titleVi: "Thiết kế & Cải tiến sản phẩm",
    body: "New designs to your brief, plus value engineering of existing items for better quality and lower cost.",
    bodyVi: "Thiết kế mới theo yêu cầu của bạn, đồng thời cải tiến sản phẩm hiện có để tăng chất lượng và giảm chi phí.",
  },
  {
    n: "04",
    href: "/services/oem-odm/",
    image: "/images/brand/dynex-service-oem.jpg",
    title: "OEM & ODM",
    titleVi: "OEM & ODM",
    body: "Build to your drawings and brand (OEM), or choose from DYNEX-developed designs under your label (ODM).",
    bodyVi: "Sản xuất theo bản vẽ và thương hiệu của bạn (OEM), hoặc chọn mẫu do DYNEX phát triển để gắn nhãn của bạn (ODM).",
  },
] as const;

function encodeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function swapCardImage(chunk: string, src: string) {
  return chunk.replace(/<img\b[^>]*>/i, (tag) => {
    const withSrc = /\bsrc=/i.test(tag)
      ? tag.replace(/\bsrc=(["'])[^"']*\1/i, `src="${src}"`)
      : tag.replace(/<img\b/i, `<img src="${src}"`);
    if (!/\bdata-src=/i.test(withSrc)) return withSrc;
    return withSrc.replace(/\bdata-src=(["'])[^"']*\1/i, `data-src="${src}"`);
  });
}

function retarget(openTag: string, href: string) {
  if (/\bhref=/i.test(openTag)) return openTag.replace(/\bhref=(["'])[^"']*\1/i, `href="${href}"`);
  return openTag.replace(/<a\b/i, `<a href="${href}"`);
}

/** Write the four customer sentences into the existing cards. Images and the rest of the page stay. */
function fillServiceCard(chunk: string, card: (typeof SERVICE_CARDS)[number]) {
  const imaged = swapCardImage(chunk, card.image);
  const title = encodeText(card.title);
  const body = encodeText(card.body);
  const labeled = imaged.replace(/<a\b[^>]*class="u-anchor-overlay"[^>]*>/i, (tag) => {
    const targeted = retarget(tag.replace(/>$/, ""), card.href);
    return `${targeted} aria-label="${title.replace(/"/g, "&quot;")}">`;
  });
  const withTitle = labeled.replace(/(class="u-anchor-overlay"[^>]*>)[\s\S]*?(<\/a\s*>)/, "$1$2");
  const textAt = withTitle.indexOf('<div class="text">');
  if (textAt < 0) return withTitle;
  const textEnd = findMatchingDivEnd(withTitle, textAt);
  if (textEnd < 0) return withTitle;
  const linkOpen = withTitle.slice(textAt, textEnd).match(/<a\b[^>]*\bu-text-strong\b[^>]*>/i)?.[0] ?? `<a class="u-text-strong" href="${card.href}">`;
  const open = retarget(linkOpen.replace(/>\s*$/, ""), card.href);
  const inner = `<p class="dynex-cap__num">${card.n}</p><div class="title"${viAttr(card.titleVi)}>${title}</div><p class="subtitle"${viAttr(card.bodyVi)}>${body}</p>${open}${viAttr("Tìm hiểu thêm →")}>Learn more →</a>`;
  return `${withTitle.slice(0, textAt)}<div class="text">${inner}</div>${withTitle.slice(textEnd)}`;
}

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Idea / Drawing",
    titleVi: "Ý tưởng / Bản vẽ",
    body: "You share the product, spec or sample.",
    bodyVi: "Bạn gửi sản phẩm, thông số hoặc mẫu.",
  },
  {
    n: "02",
    title: "Design & Improve",
    titleVi: "Thiết kế & Cải tiến",
    body: "Drawings, prototypes and cost optimization.",
    bodyVi: "Bản vẽ, mẫu thử và tối ưu chi phí.",
  },
  {
    n: "03",
    title: "Factory Sourcing",
    titleVi: "Tìm nhà máy",
    body: "Audit, quotation and supplier selection.",
    bodyVi: "Đánh giá, báo giá và chọn nhà cung cấp.",
  },
  {
    n: "04",
    title: "Production",
    titleVi: "Sản xuất",
    body: "OEM/ODM production with order follow-up.",
    bodyVi: "Sản xuất OEM/ODM, theo dõi đơn hàng.",
  },
  {
    n: "05",
    title: "Quality Control",
    titleVi: "Kiểm soát chất lượng",
    body: "In-production and pre-shipment inspection.",
    bodyVi: "Kiểm tra trong sản xuất và trước khi xuất hàng.",
  },
  {
    n: "06",
    title: "Logistics",
    titleVi: "Logistics",
    body: "Consolidation, export and delivery to your door.",
    bodyVi: "Gom hàng, xuất khẩu và giao đến tận nơi.",
  },
] as const;

/** Six steps using the same card as the service row: number, title, one sentence. */
export function customerProcessHtml() {
  const items = PROCESS_STEPS.map(
    (step) =>
      `<div class="card"><div class="text"><p class="dynex-cap__num">${step.n}</p><div class="title"${viAttr(step.titleVi)}>${encodeText(step.title)}</div><p class="subtitle"${viAttr(step.bodyVi)}>${encodeText(step.body)}</p></div></div>`,
  ).join("");
  return `<section id="process" class="dynex-steps">
  <div class="dynex-steps__wrap">
    <p class="dynex-eyebrow"${viAttr("Cách chúng tôi làm việc")}>How we work</p>
    <h2${viAttr("Từ ý tưởng đến kho hàng của bạn trong sáu bước")}>From idea to your warehouse in six steps</h2>
    <div class="content-cards content-cards--capabilities">${items}</div>
  </div>
</section>`;
}

/** Drop a Hubs homepage block by section id. */
export function stripHomeSection(body: string, marker: string) {
  const idAt = body.indexOf(marker);
  if (idAt < 0) return body;
  const start = body.lastIndexOf('<div class="section--background-light">', idAt);
  if (start < 0) return body;
  const end = findMatchingDivEnd(body, start);
  if (end < 0) return body;
  return `${body.slice(0, start)}${body.slice(end)}`;
}

/** Drop the old Hubs “US warehouse in six steps” block. Replaced by `#process`. */
export function stripOrderingProcess(body: string) {
  return stripHomeSection(body, 'id="our-ordering-process"');
}

/** Drop the Hubs part gallery (“See exactly what you get before it ships”). */
export function stripPartGallery(body: string) {
  return stripHomeSection(body, 'id="part-gallery-homepage"');
}

/** Place the step row immediately after the four service cards. */
export function applyCustomerProcess(body: string) {
  const cleared = stripHomeSection(
    stripHomeSection(stripPartGallery(stripOrderingProcess(body)), 'id="need-parts-even-faster"'),
    'id="case-studies-gallery"',
  );
  if (cleared.includes('id="process"')) return cleared;
  const marker = 'id="manufacturing-capabilities"';
  const idAt = cleared.indexOf(marker);
  if (idAt < 0) return cleared;
  const start = cleared.lastIndexOf('<div class="section--background-light">', idAt);
  if (start < 0) return cleared;
  const end = findMatchingDivEnd(cleared, start);
  if (end < 0) return cleared;
  return `${cleared.slice(0, end)}${customerProcessHtml()}${cleared.slice(end)}`;
}

const SERVICES_EYEBROW = `<p class="dynex-eyebrow"${viAttr("Chúng tôi làm gì")}>What we do</p>`;

export function applyCustomerServices(body: string) {
  const marker = 'id="manufacturing-capabilities"';
  const idAt = body.indexOf(marker);
  if (idAt < 0) return body;
  const start = body.lastIndexOf('<div class="section--background-light">', idAt);
  if (start < 0) return body;
  const end = findMatchingDivEnd(body, start);
  if (end < 0) return body;

  let section = body.slice(start, end);
  if (!section.includes("dynex-eyebrow")) {
    section = section.replace(/<h2\b[^>]*id="our-manufacturing-capabilities"[^>]*>/i, (tag) => `${SERVICES_EYEBROW}${tag}`);
  }
  const chunks = section.split('<div class="card">');
  if (chunks.length < SERVICE_CARDS.length + 1) return body;
  const next = chunks.map((chunk, index) => {
    const card = SERVICE_CARDS[index - 1];
    return card ? fillServiceCard(chunk, card) : chunk;
  });
  return `${body.slice(0, start)}${next.join('<div class="card">')}${body.slice(end)}`;
}

/** Customer footer: logo, three columns, copyright. No newsletter or socials. */
export function customerFooterHtml() {
  const logo = `<a class="dynex-foot__logo" href="/" aria-label="DYNEX"><span>DYNE</span>${MARK}</a>`;
  return `<footer class="dynex-foot">
  <div class="dynex-foot__wrap dynex-foot__row">
    <div class="dynex-foot__col dynex-foot__brand">${logo}<p class="dynex-foot__tag"${viAttr("Kết nối tin cậy")}>Trusted Connection</p></div>
    <div class="dynex-foot__col"><b${viAttr("Dịch vụ")}>Services</b>
      <a class="dynex-foot__link" href="/services/sourcing-qa/"${viAttr("Tìm nguồn hàng & QA")}>Sourcing &amp; QA</a>
      <a class="dynex-foot__link" href="/services/logistics/"${viAttr("Dịch vụ Logistics")}>Logistic Services</a>
      <a class="dynex-foot__link" href="/services/product-design/"${viAttr("Thiết kế sản phẩm")}>Product Design</a>
      <a class="dynex-foot__link" href="/services/oem-odm/"${viAttr("OEM & ODM")}>OEM &amp; ODM</a></div>
    <div class="dynex-foot__col"><b${viAttr("Công ty")}>Company</b>
      <a class="dynex-foot__link" href="/about/"${viAttr("Về chúng tôi")}>About Us</a>
      <a class="dynex-foot__link" href="/#products"${viAttr("Sản phẩm")}>Products</a>
      <a class="dynex-foot__link" href="/contact/"${viAttr("Liên hệ")}>Contact</a></div>
    <div class="dynex-foot__col"><b${viAttr("Liên hệ")}>Contact</b>
      <span${viAttr("Tầng 8, 36 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, Việt Nam")}>${company.address}</span>
      <a class="dynex-foot__link" href="mailto:${company.email}">${company.email}</a>
      <a class="dynex-foot__link" href="tel:${company.phoneHref}">${company.phone}</a></div>
  </div>
  <div class="dynex-foot__wrap dynex-foot__copy">© 2026 DYNEX · ${company.domain}</div>
</footer>`;
}

export function applyCustomerFooter(body: string) {
  const start = body.search(/<footer\b/i);
  if (start < 0) return body;
  const end = body.toLowerCase().indexOf("</footer>", start);
  if (end < 0) return body;
  return `${body.slice(0, start)}${customerFooterHtml()}${body.slice(end + "</footer>".length)}`;
}

export function applyCustomerHeader(body: string) {
  const start = body.search(/<header\b[^>]*\bh3d-navbar\b/i);
  if (start < 0) return body;
  const end = body.indexOf("</header>", start);
  if (end < 0) return body;
  return `${body.slice(0, start)}${customerHeaderHtml()}${body.slice(end + "</header>".length)}`;
}

/**
 * Replace Hubs `cnc-hero` (+ optional hero-toggle script) with customer hero.
 * No-op if marker missing (non-home pages).
 */
function plainText(chunk: string, tag: string) {
  const inner = chunk.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"))?.[1] ?? "";
  return inner
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function heroImage(chunk: string) {
  for (const tag of chunk.match(/<img\b[^>]*>/gi) ?? []) {
    const dataSrc = tag.match(/\bdata-src=(["'])([^"']+)\1/i)?.[2];
    const src = tag.match(/\bsrc=(["'])([^"']+)\1/i)?.[2];
    const url = dataSrc && !dataSrc.includes("trans.gif") ? dataSrc : src;
    if (!url || url.includes("trans.gif")) continue;
    const alt = tag.match(/\balt=(["'])([^"']*)\1/i)?.[2] || "DYNEX";
    return { url, alt };
  }
  return { url: HERO_QC_SRC, alt: "Isometric product icons: garden, towing, cargo, molding, and tool design" };
}

/** Same banner shell as home. Copy and photo come from the page. No stats row. */
export function detailBannerHtml(parts: { title: string; sub: string; image: string; alt: string }) {
  const title = encodeText(parts.title);
  const sub = encodeText(parts.sub || "One partner from the drawing to your warehouse.");
  const alt = encodeText(parts.alt);
  return `<section class="dynex-hero" aria-label="${title.replace(/"/g, "&quot;")}">
  <div class="dynex-hero__wrap dynex-hero__row">
    <div class="dynex-hero__txt">
      <p class="dynex-hero__eyebrow"${viAttr("Tìm nguồn hàng · Chất lượng · Logistics · Thiết kế")}>Sourcing · Quality · Logistics · Design</p>
      <h1>${title}</h1>
      <p class="dynex-hero__sub">${sub}</p>
      <div class="dynex-hero__btns">
        <a class="dynex-hero__btn dynex-hero__btn--lg" href="/contact/"${viAttr("Yêu cầu báo giá")}>Request a Quote</a>
        <a class="dynex-hero__btn dynex-hero__btn--ghost" href="/services/"${viAttr("Khám phá dịch vụ")}>Explore Services</a>
      </div>
    </div>
    <div class="dynex-hero__ph"><img src="${parts.image}" alt="${alt}" width="840" height="630" fetchpriority="high" decoding="async" /></div>
  </div>
</section>`;
}

function bannerFrom(chunk: string) {
  const title = plainText(chunk, "h1");
  if (!title) return null;
  const image = heroImage(chunk);
  return detailBannerHtml({ title, sub: plainText(chunk, "p"), image: image.url, alt: image.alt });
}

/** Detail pages: paint the Hubs hero or dark title block with the home banner. */
export function applyDetailBanner(body: string) {
  if (body.includes(HERO_MARKER)) {
    const markerAt = body.indexOf(HERO_MARKER);
    const start = body.lastIndexOf("<div", markerAt);
    if (start < 0) return body;
    const end = findMatchingDivEnd(body, start);
    if (end < 0) return body;
    const next = bannerFrom(body.slice(start, end));
    return next ? `${body.slice(0, start)}${next}${body.slice(end)}` : body;
  }

  const start = body.indexOf('<div class="section--dark-grey">');
  if (start < 0) return body;
  const end = findMatchingDivEnd(body, start);
  if (end < 0) return body;
  const next = bannerFrom(body.slice(start, end));
  return next ? `${body.slice(0, start)}${next}${body.slice(end)}` : body;
}

export function applyCustomerHero(body: string) {
  const markerAt = body.indexOf(HERO_MARKER);
  if (markerAt < 0) return body;

  const start = body.lastIndexOf("<div", markerAt);
  if (start < 0) return body;

  const scriptAt = body.indexOf('<script src="/hero-toggle.js"', start);
  let end: number;
  if (scriptAt > start) {
    const scriptClose = body.indexOf("</script>", scriptAt);
    end = scriptClose >= 0 ? scriptClose + "</script>".length : scriptAt;
  } else {
    end = findMatchingDivEnd(body, start);
    if (end < 0) return body;
  }

  return `${body.slice(0, start)}${customerHeroHtml()}${body.slice(end)}`;
}

function findMatchingDivEnd(html: string, openStart: number) {
  const openTagEnd = html.indexOf(">", openStart);
  if (openTagEnd < 0) return -1;
  let depth = 1;
  const re = /<\/?div\b[^>]*>/gi;
  re.lastIndex = openTagEnd + 1;
  for (let match = re.exec(html); match; match = re.exec(html)) {
    const tag = match[0];
    if (/^<div\b/i.test(tag) && !/\/>$/.test(tag)) depth += 1;
    else if (/^<\/div/i.test(tag)) {
      depth -= 1;
      if (depth === 0) return match.index + tag.length;
    }
  }
  return -1;
}
