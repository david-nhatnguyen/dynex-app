import type { PageDocument } from "@/lib/markup";
import { loadHomepage } from "@/lib/markup";
import { company, nav, products, reasons, services, steps, theme } from "@/content/dynex";
import { hrefFor, type ResolvedPage } from "@/content/resolve-page";

function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function t(_locale: ResolvedPage["locale"], en: string, _vi: string) {
  return en;
}

let cachedShell: { styles: string; scripts: PageDocument["scripts"]; tail: string } | null = null;

function shell() {
  if (cachedShell) return cachedShell;
  const home = loadHomepage();
  const footerAt = home.body.lastIndexOf("<footer");
  const footerEnd = home.body.indexOf("</footer>", footerAt);
  const tail = footerEnd >= 0 ? home.body.slice(footerEnd + "</footer>".length) : "";
  cachedShell = {
    styles: home.styles,
    scripts: home.scripts,
    tail: tail
      .replaceAll("Protolabs Network", company.name)
      .replaceAll("Protolabs", company.name)
      .replaceAll("Hubs", company.name),
  };
  return cachedShell;
}

function wordmark(href: string) {
  return `<a href="${href}" class="dynex-brand"><span class="dynex-wordmark">DYNE</span><svg class="dynex-mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M6 22 L18 8" stroke="${theme.blue}" stroke-width="3.2" stroke-linecap="round"/><path d="M10 7h11v11" fill="none" stroke="${theme.orange}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 7l-7 14" fill="none" stroke="${theme.orange}" stroke-width="3.2" stroke-linecap="round"/></svg></a>`;
}

function header(page: ResolvedPage) {
  const links = nav
    .map((item) => {
      const href = page.locale === "vi" ? `/vi${item.href}` : item.href;
      const label = t(page.locale, item.en, item.vi);
      return `<a class="dynex-navlink" href="${href}">${esc(label)}</a>`;
    })
    .join("");
  const enHref = hrefFor(page.bare, "en");
  const quoteHref = `${hrefFor([], page.locale)}#quote`;
  return `<header class="h3d-navbar is-fixed" id="h3d-navbar">
    ${wordmark(hrefFor([], page.locale))}
    <nav id="navbar__menu" class="h3d-navbar__menu" aria-label="Primary">
      <div class="dynex-nav">${links}
        <span class="dynex-lang"><a href="${enHref}" aria-current="true">EN</a></span>
        <a class="dynex-btn dynex-btn-orange" href="${quoteHref}">${t(page.locale, "Get a Quote", "Báo giá")}</a>
      </div>
    </nav>
  </header>`;
}

function footer(locale: ResolvedPage["locale"]) {
  const serviceLinks = services
    .map((item) => `<li><a class="footer-menu__link" href="${hrefFor(["services"], locale)}#${item.slug}">${esc(t(locale, item.en.name, item.vi.name))}</a></li>`)
    .join("");
  return `<footer class="section--black">
    <section class="section section--extra-large section--no-margin u-margin-top-2 u-margin-bottom-2 footer-menu util-text-extra-small">
      <div class="footer-menu__logo-container">${wordmark(hrefFor([], locale))}<p>${esc(company.tagline)}</p></div>
      <div class="footer-menu__container"><ul class="footer-menu__list"><li class="footer-menu__title u-text-white">${t(locale, "Services", "Dịch vụ")}</li>${serviceLinks}</ul></div>
      <div class="footer-menu__container"><ul class="footer-menu__list">
        <li class="footer-menu__title u-text-white">${t(locale, "Company", "Công ty")}</li>
        <li><a class="footer-menu__link" href="${hrefFor(["about"], locale)}">${t(locale, "About Us", "Giới thiệu")}</a></li>
        <li><a class="footer-menu__link" href="${hrefFor(["services"], locale)}">${t(locale, "Services", "Dịch vụ")}</a></li>
        <li><a class="footer-menu__link" href="${hrefFor(["contact"], locale)}">${t(locale, "Contact", "Liên hệ")}</a></li>
      </ul></div>
      <div class="footer-menu__container"><ul class="footer-menu__list">
        <li class="footer-menu__title u-text-white">${t(locale, "Contact", "Liên hệ")}</li>
        <li class="footer-menu__link">${esc(company.address)}</li>
        <li><a class="footer-menu__link" href="mailto:${company.email}">${company.email}</a></li>
        <li><a class="footer-menu__link" href="tel:${company.phoneHref}">${company.phone}</a></li>
      </ul></div>
    </section>
    <p class="dynex-copy">© 2026 ${company.legalName} · ${company.domain}</p>
  </footer>`;
}

const frameCss = `<style>
  header.h3d-navbar.is-fixed{background:${theme.cream} !important;color:${theme.navy} !important;position:sticky !important;top:0;z-index:30;display:flex !important;align-items:center;gap:28px;height:auto !important;min-height:72px;padding:12px 28px !important;box-shadow:none !important}
  .dynex-brand{display:inline-flex;align-items:center;gap:0;text-decoration:none;color:${theme.navy}}
  .dynex-wordmark{color:${theme.navy};font-weight:700;letter-spacing:.04em;font-size:26px;line-height:1}
  .dynex-mark{width:26px;height:26px;margin-left:1px}
  .h3d-navbar__menu{display:block !important;position:static !important;background:transparent !important;flex:1}
  .dynex-nav{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:18px 22px}
  .dynex-navlink,.dynex-lang,.dynex-lang a{color:${theme.navy} !important;text-decoration:none;font-size:15px}
  .dynex-lang a[aria-current="true"]{font-weight:700}
  .dynex-btn{display:inline-flex;align-items:center;justify-content:center;border-radius:8px;padding:12px 18px;font-weight:650;text-decoration:none;border:0;cursor:pointer;font:inherit}
  .dynex-btn-orange{background:${theme.orange};color:#fff !important}
  .dynex-btn-ghost{background:transparent;color:#fff !important;border:1px solid #3a4f69}
  .dynex-btn-line{background:#fff;color:${theme.navy} !important;border:1px solid ${theme.navy}}
  .dynex-btn-navy{background:${theme.navy};color:#fff !important;width:100%}
  .dynex-page{color:${theme.navy};background:${theme.cream}}
  .dynex-wrap{width:min(1120px,calc(100% - 40px));margin:0 auto}
  .dynex-hero{background:${theme.navy};color:#fff;padding:64px 0 28px}
  .dynex-hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:36px;align-items:center}
  .dynex-hero h1,.dynex-band h2,.dynex-section h2,.dynex-section h1,.dynex-motto h2{font-weight:650;letter-spacing:-.03em;line-height:1.08;color:inherit}
  .dynex-hero h1{font-size:52px;max-width:16ch;margin:12px 0}
  .dynex-kicker{color:${theme.orange};font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700}
  .dynex-hero p{max-width:46ch;font-size:18px;color:#d5dde6}
  .dynex-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
  .dynex-photo,.dynex-shot{background:${theme.photo};border-radius:16px;min-height:280px;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#5c6570}
  .dynex-photo{border:1.5px dashed #8ea0b5;background:#17293f;color:#bfcbda;min-height:320px}
  .dynex-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;border-top:1px solid #22364f;margin-top:36px;padding:22px 0 8px}
  .dynex-stats strong{display:block;font-size:36px;color:${theme.orange}}
  .dynex-stats span{font-size:14px;color:#bfcbda}
  .dynex-section{padding:72px 0}
  .dynex-section h2,.dynex-section h1{font-size:40px;margin:8px 0 24px;color:${theme.navy}}
  .dynex-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px}
  .dynex-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .dynex-grid-5{grid-template-columns:repeat(5,1fr)}
  .dynex-grid-6{grid-template-columns:repeat(6,1fr)}
  .dynex-card{background:#fff;border-radius:16px;padding:20px;height:100%;color:${theme.navy};text-decoration:none;box-shadow:0 8px 24px rgba(14,27,44,.05);overflow:hidden}
  .dynex-card h3{margin:8px 0;font-size:18px}
  .dynex-card p{color:#46505e}
  .dynex-services .dynex-card{border-top:4px solid ${theme.orange}}
  .dynex-services .dynex-card:nth-child(even){border-top-color:${theme.blue}}
  .dynex-num{font-size:22px;font-weight:700;color:${theme.orange}}
  .dynex-card a{color:${theme.blue};text-decoration:none;font-weight:650}
  .dynex-stepnum{width:36px;height:36px;border-radius:50%;background:${theme.navy};color:#fff;display:grid;place-items:center;font-weight:700}
  .dynex-shot{min-height:140px;margin:-20px -20px 16px;border-radius:16px 16px 0 0}
  .dynex-band{background:${theme.navy};color:#fff;padding:72px 0}
  .dynex-band h2,.dynex-band h3{color:#fff}
  .dynex-band .dynex-grid{grid-template-columns:1.1fr .9fr;align-items:start}
  .dynex-reason{border-top:1px solid #22364f;padding:14px 0}
  .dynex-reason h3{margin:0 0 4px;font-size:16px}
  .dynex-reason h3::before{content:"✓  ";color:${theme.orange}}
  .dynex-qc{background:#17293f;border-radius:16px;padding:24px}
  .dynex-qc .dynex-photo{min-height:160px;margin:16px 0}
  .dynex-motto{background:${theme.orange};color:${theme.navy};padding:36px 0}
  .dynex-motto .dynex-kicker{color:${theme.navy}}
  .dynex-motto .dynex-wrap{display:grid;grid-template-columns:1.2fr .8fr;gap:24px;align-items:center}
  .dynex-quote-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:32px;align-items:start}
  .dynex-form{display:grid;grid-template-columns:1fr 1fr;gap:12px;background:#fff;border-radius:16px;padding:20px;box-shadow:0 8px 24px rgba(14,27,44,.06)}
  .dynex-form label{display:flex;flex-direction:column;gap:6px;font-size:14px;color:${theme.navy}}
  .dynex-form input,.dynex-form select,.dynex-form textarea{border:1px solid #d5d8de;border-radius:8px;padding:10px 12px;font:inherit;background:#fff}
  .dynex-span{grid-column:1 / -1}
  .dynex-table{width:100%;border-collapse:collapse}
  .dynex-table th,.dynex-table td{text-align:left;padding:8px 0;border-bottom:1px solid #e6e6e6}
  footer.section--black{background:${theme.navy} !important}
  footer .dynex-wordmark,footer .dynex-brand{color:#fff}
  .dynex-copy{color:#bfcbda;padding:0 28px 28px;font-size:13px}
  .dynex-note{background:#fff;border-radius:12px;padding:16px}
  @media (max-width: 992px){
    header.h3d-navbar.is-fixed{flex-wrap:wrap;align-items:flex-start}
    .dynex-nav{justify-content:flex-start}
    .dynex-hero h1{font-size:36px}
    .dynex-hero-grid,.dynex-stats,.dynex-grid,.dynex-grid-5,.dynex-grid-6,.dynex-band .dynex-grid,.dynex-motto .dynex-wrap,.dynex-form,.dynex-quote-grid{grid-template-columns:1fr}
    .dynex-photo{min-height:180px}
  }
</style>`;

function stats(locale: ResolvedPage["locale"]) {
  const items = [
    [`${company.stats.factories}+`, t(locale, "Partner factories", "Nhà máy đối tác")],
    [String(company.stats.years), t(locale, "Years of US-market experience", "Năm kinh nghiệm thị trường Mỹ")],
    [String(company.stats.categories), t(locale, "Product categories", "Nhóm sản phẩm")],
    [String(company.stats.contacts), t(locale, "Single point of contact", "Đầu mối liên hệ")],
  ];
  return `<div class="dynex-stats">${items.map(([n, label]) => `<div><strong>${n}</strong><span>${esc(label)}</span></div>`).join("")}</div>`;
}

function actions(locale: ResolvedPage["locale"], secondHref: string, second: string, tone: "dark" | "light" = "light") {
  const secondClass = tone === "dark" ? "dynex-btn-ghost" : "dynex-btn-line";
  return `<div class="dynex-actions">
    <a class="dynex-btn dynex-btn-orange" href="${hrefFor([], locale)}#quote">${t(locale, "Request a Quote", "Yêu cầu báo giá")}</a>
    <a class="dynex-btn ${secondClass}" href="${secondHref}">${esc(second)}</a>
  </div>`;
}

function home(page: ResolvedPage) {
  const locale = page.locale;
  const serviceCards = services
    .map(
      (item) => `<article class="dynex-card"><div class="dynex-num">0${item.order}</div><h3>${esc(t(locale, item.en.name, item.vi.name))}</h3><p>${esc(t(locale, item.en.summary, item.vi.summary))}</p><a href="${hrefFor(["services"], locale)}#${item.slug}">${t(locale, "Learn more", "Xem thêm")} →</a></article>`,
    )
    .join("");
  const stepCards = steps
    .map(
      (item) => `<article class="dynex-card"><div class="dynex-stepnum">${item.n}</div><h3>${esc(t(locale, item.en.title, item.vi.title))}</h3><p>${esc(t(locale, item.en.text, item.vi.text))}</p></article>`,
    )
    .join("");
  const shots: Record<string, [string, string]> = {
    "lawn-garden": ["garden tools", "dụng cụ làm vườn"],
    towing: ["towing hitch", "móc kéo"],
    "cargo-management": ["ratchet straps", "dây tăng đơ"],
    "plastic-injection-molding": ["molded parts", "chi tiết ép"],
    "tool-design": ["injection mold", "khuôn ép"],
  };
  const productCards = products
    .map((item) => {
      const shot = shots[item.slug] || [item.en.name, item.vi.name];
      return `<article class="dynex-card"><div class="dynex-shot">${esc(t(locale, `[Photo: ${shot[0]}]`, `[Ảnh: ${shot[1]}]`))}</div><h3>${esc(t(locale, item.en.name, item.vi.name))}</h3><p>${esc(t(locale, item.en.summary, item.vi.summary))}</p></article>`;
    })
    .join("");
  const reasonItems = reasons
    .map((item) => `<div class="dynex-reason"><h3>${esc(t(locale, item.en.title, item.vi.title))}</h3><p>${esc(t(locale, item.en.text, item.vi.text))}</p></div>`)
    .join("");
  return `<section class="dynex-hero"><div class="dynex-wrap">
      <div class="dynex-hero-grid">
        <div>
          <p class="dynex-kicker">${t(locale, "Sourcing · Quality · Logistics · Design", "Tìm nguồn · Chất lượng · Logistics · Thiết kế")}</p>
          <h1>${t(locale, "Your trusted sourcing & manufacturing partner in Southeast Asia", "Đối tác sourcing và sản xuất đáng tin tại Đông Nam Á")}</h1>
          <p>${t(locale, "From design to your US warehouse – one partner, full transparency. We connect US brands with vetted factories in Vietnam and Southeast Asia.", "Từ thiết kế đến kho của bạn tại Mỹ – một đối tác, minh bạch. Chúng tôi nối thương hiệu Mỹ với nhà máy đã kiểm tại Việt Nam và Đông Nam Á.")}</p>
          ${actions(locale, hrefFor(["services"], locale), t(locale, "Explore Services", "Xem dịch vụ"), "dark")}
        </div>
        <div class="dynex-photo">${t(locale, "[Photo: DYNEX QC inspector checking products at a partner factory]", "[Ảnh: nhân viên QC DYNEX kiểm hàng tại nhà máy đối tác]")}</div>
      </div>
      ${stats(locale)}
    </div></section>
    <section class="dynex-section dynex-services"><div class="dynex-wrap">
      <p class="dynex-kicker">${t(locale, "What we do", "Chúng tôi làm gì")}</p>
      <h2>${t(locale, "Four services, one accountable partner", "Bốn dịch vụ, một đầu mối chịu trách nhiệm")}</h2>
      <div class="dynex-grid">${serviceCards}</div>
    </div></section>
    <section class="dynex-section"><div class="dynex-wrap">
      <p class="dynex-kicker">${t(locale, "How we work", "Quy trình")}</p>
      <h2>${t(locale, "From idea to your US warehouse in six steps", "Từ ý tưởng đến kho tại Mỹ trong sáu bước")}</h2>
      <div class="dynex-grid dynex-grid-6">${stepCards}</div>
    </div></section>
    <section class="dynex-section"><div class="dynex-wrap">
      <div class="dynex-head"><div><p class="dynex-kicker">${t(locale, "Products", "Sản phẩm")}</p><h2>${t(locale, "Categories we know inside out", "Nhóm hàng chúng tôi nắm rõ")}</h2></div></div>
      <div class="dynex-grid dynex-grid-5">${productCards}</div>
    </div></section>
    <section class="dynex-band"><div class="dynex-wrap dynex-grid">
      <div>
        <p class="dynex-kicker">${t(locale, "Why DYNEX", "Vì sao DYNEX")}</p>
        <h2>${t(locale, "On the ground in Asia. Aligned with US standards.", "Có mặt tại châu Á. Khớp chuẩn Mỹ.")}</h2>
        ${reasonItems}
      </div>
      <div class="dynex-qc">
        <p class="dynex-kicker">${t(locale, "Transparent quality", "Chất lượng minh bạch")}</p>
        <h3>${t(locale, "See exactly what you get before it ships", "Thấy rõ hàng trước khi lên tàu")}</h3>
        <p>${t(locale, "Every order comes with photo-based inspection reports. NCR and SCAR are tracked until closed, and suppliers are rated on a scorecard.", "Mỗi đơn có báo cáo kiểm bằng ảnh. NCR và SCAR được theo dõi đến khi đóng, nhà cung cấp có bảng điểm.")}</p>
        <div class="dynex-photo">${t(locale, "[Preview: sample Final Random Inspection report]", "[Xem trước: báo cáo kiểm mẫu]")}</div>
        <a class="dynex-btn dynex-btn-orange" href="/quality/sample-qc-report/">${t(locale, "Download Sample QC Report (PDF)", "Tải báo cáo QC mẫu (PDF)")}</a>
      </div>
    </div></section>
    <section class="dynex-motto"><div class="dynex-wrap">
      <div><p class="dynex-kicker">${t(locale, "Our motto", "Châm ngôn")}</p><h2>${esc(company.motto)}</h2></div>
      <p>${esc(company.meaning)}</p>
    </div></section>
    ${quoteBlock(page)}`;
}

function serviceCards(locale: ResolvedPage["locale"]) {
  return services
    .map((item) => {
      const points = (locale === "vi" ? item.vi.points : item.en.points).map((point) => `<li>${esc(point)}</li>`).join("");
      return `<article class="dynex-card" id="${item.slug}"><div class="dynex-num">0${item.order}</div><h3>${esc(t(locale, item.en.name, item.vi.name))}</h3><p>${esc(t(locale, item.en.summary, item.vi.summary))}</p><ul>${points}</ul></article>`;
    })
    .join("");
}

function article(page: ResolvedPage, kicker: string, title: string, body: string) {
  return `<section class="dynex-section"><div class="dynex-wrap"><p class="dynex-kicker">${esc(kicker)}</p><h1>${esc(title)}</h1>${body}${actions(page.locale, hrefFor(["contact"], page.locale), t(page.locale, "Talk to us", "Trao đổi với chúng tôi"))}</div></section>`;
}

function quoteBlock(page: ResolvedPage) {
  const locale = page.locale;
  const options = products
    .map((item) => `<option value="${esc(item.en.name)}">${esc(t(locale, item.en.name, item.vi.name))}</option>`)
    .join("");
  return `<section class="dynex-section" id="quote"><div class="dynex-wrap dynex-quote-grid">
    <div>
      <p class="dynex-kicker">${t(locale, "Get a quote", "Báo giá")}</p>
      <h2>${t(locale, "Have a product idea or drawing?", "Bạn có ý tưởng hoặc bản vẽ?")}</h2>
      <p>${t(locale, `Send it to us. Our team will review your request and reply within ${company.replyHours} hours.`, `Gửi cho chúng tôi. Đội ngũ phản hồi trong ${company.replyHours} giờ.`)}</p>
      <p><strong>Email:</strong> <a href="mailto:${company.email}">${company.email}</a><br><strong>${t(locale, "Phone / WhatsApp", "Điện thoại / WhatsApp")}:</strong> <a href="tel:${company.phoneHref}">${company.phone}</a><br><strong>${t(locale, "Office", "Văn phòng")}:</strong> ${esc(company.address)}</p>
    </div>
    <form class="dynex-form" method="post" action="/api/rfq" enctype="multipart/form-data">
      <input type="hidden" name="locale" value="${locale}">
      <label>${t(locale, "Full name", "Họ tên")}<input name="fullName" required></label>
      <label>${t(locale, "Company", "Công ty")}<input name="company"></label>
      <label>${t(locale, "Work email", "Email công việc")}<input name="email" type="email" required></label>
      <label>${t(locale, "Product category", "Nhóm sản phẩm")}<select name="category" required><option value="">${t(locale, "Select", "Chọn")}</option>${options}</select></label>
      <label>${t(locale, "Estimated quantity", "Số lượng dự kiến")}<input name="quantity" required></label>
      <label>${t(locale, "Target price (USD)", "Giá mục tiêu (USD)")}<input name="targetPrice"></label>
      <label class="dynex-span">${t(locale, "Upload drawing or spec (PDF, STEP, DWG)", "Đính kèm bản vẽ (PDF, STEP, DWG)")}<input name="drawing" type="file" accept=".pdf,.step,.stp,.dwg,.dxf"></label>
      <label class="dynex-span">${t(locale, "Project details", "Chi tiết dự án")}<textarea name="details" rows="5"></textarea></label>
      <button class="dynex-btn dynex-btn-navy dynex-span" type="submit">${t(locale, "Send Request", "Gửi yêu cầu")}</button>
    </form>
  </div></section>`;
}

function thankYou(page: ResolvedPage) {
  const locale = page.locale;
  return `<section class="dynex-section"><div class="dynex-wrap">
    <p class="dynex-kicker">${t(locale, "Thank you", "Cảm ơn")}</p>
    <h1>${t(locale, "We received your request", "Chúng tôi đã nhận yêu cầu")}</h1>
    <p>${t(locale, `Our team will reply within ${company.replyHours} hours at the work email you entered.`, `Đội ngũ phản hồi trong ${company.replyHours} giờ qua email bạn đã nhập.`)}</p>
    <div class="dynex-actions">
      <a class="dynex-btn dynex-btn-orange" href="${hrefFor([], locale)}">${t(locale, "Back to home", "Về trang chủ")}</a>
      <a class="dynex-btn dynex-btn-line" href="${hrefFor(["contact"], locale)}">${t(locale, "Contact", "Liên hệ")}</a>
    </div>
  </div></section>`;
}

function main(page: ResolvedPage) {
  const locale = page.locale;
  switch (page.kind) {
    case "home":
      return home(page);
    case "about":
      return article(
        page,
        t(locale, "About", "Giới thiệu"),
        t(locale, "One partner from your drawing to a US warehouse", "Một đối tác từ bản vẽ đến kho tại Mỹ"),
        `<p>${esc(company.meaning)}</p><p>${t(locale, "DYNEX searches, audits and manages factories in Vietnam and Southeast Asia for US brands. You keep one contact for design, production, inspection and shipping.", "DYNEX tìm, đánh giá và quản lý nhà máy tại Việt Nam và Đông Nam Á cho thương hiệu Mỹ. Bạn có một đầu mối cho thiết kế, sản xuất, kiểm hàng và vận chuyển.")}</p>${stats(locale)}`,
      );
    case "services":
      return `<section class="dynex-section"><div class="dynex-wrap"><p class="dynex-kicker">${t(locale, "Services", "Dịch vụ")}</p><h1>${t(locale, "Four services, one accountable partner", "Bốn dịch vụ, một đầu mối")}</h1><div class="dynex-grid">${serviceCards(locale)}</div></div></section>`;
    case "contact":
      return `${article(
        page,
        t(locale, "Contact", "Liên hệ"),
        t(locale, "Talk to the DYNEX desk in Ho Chi Minh City", "Liên hệ bàn làm việc DYNEX tại TP. Hồ Chí Minh"),
        `<p><a href="mailto:${company.email}">${company.email}</a><br><a href="tel:${company.phoneHref}">${company.phone}</a><br>${esc(company.address)}</p>`,
      )}${quoteBlock(page)}`;
    case "thankyou":
      return thankYou(page);
    case "partner":
      return article(
        page,
        t(locale, "Partner network", "Mạng lưới đối tác"),
        t(locale, "Vetted factories in Vietnam and Southeast Asia", "Nhà máy đã thẩm định tại Việt Nam và Đông Nam Á"),
        `<p>${t(locale, "DYNEX audits suppliers before they join the network. One contact covers sourcing, inspection, and shipment.", "DYNEX đánh giá nhà cung cấp trước khi đưa vào mạng lưới. Một đầu mối cho sourcing, kiểm hàng và vận chuyển.")}</p>`,
      );
  }
}

export function pageCopy(page: ResolvedPage): { title: string; description: string } {
  const locale = page.locale;
  const brand = company.name;
  if (page.kind === "home") {
    return {
      title: t(locale, `${brand} | Sourcing and manufacturing partner in Southeast Asia`, `${brand} | Đối tác sourcing và sản xuất tại Đông Nam Á`),
      description: t(
        locale,
        "From design to your US warehouse. One partner for sourcing, quality, logistics and design in Vietnam and Southeast Asia.",
        "Từ thiết kế đến kho tại Mỹ. Một đối tác cho sourcing, chất lượng, logistics và thiết kế.",
      ),
    };
  }
  const titles: Record<Exclude<ResolvedPage["kind"], "home">, [string, string]> = {
    about: ["About DYNEX", "Giới thiệu DYNEX"],
    services: ["Services", "Dịch vụ"],
    contact: ["Contact", "Liên hệ"],
    thankyou: ["Thank you", "Cảm ơn"],
    partner: ["Partner network", "Mạng lưới đối tác"],
  };
  const pair = titles[page.kind];
  return { title: `${t(locale, pair[0], pair[1])} | ${brand}`, description: company.tagline };
}

export function composeDynexDocument(page: ResolvedPage): PageDocument {
  const parts = shell();
  const copy = pageCopy(page);
  return {
    styles: parts.styles + frameCss,
    scripts: parts.scripts,
    body: `${header(page)}<div class="dynex-page">${main(page)}</div>${footer(page.locale)}${parts.tail}`,
    title: copy.title,
    description: copy.description,
    languages: {
      en: hrefFor(page.bare, "en"),
      "x-default": hrefFor(page.bare, "en"),
    },
  };
}
