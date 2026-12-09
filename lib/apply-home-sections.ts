import { company } from "@/content/dynex";
import { viAttr } from "./dynex-lang";

const CHECK = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F26B1D" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 12 10 18 20 6"/></svg>`;

const REASONS = [
  {
    title: "On the ground in Southeast Asia",
    titleVi: "Có mặt tại Đông Nam Á",
    body: "Our team is at the factory, not behind a screen – direct control over every order.",
    bodyVi: "Đội ngũ của chúng tôi có mặt tại nhà máy, không chỉ làm việc qua màn hình – kiểm soát trực tiếp từng đơn hàng.",
  },
  {
    title: "We understand global buyers",
    titleVi: "Hiểu khách hàng quốc tế",
    body: "Hands-on experience with international requirements, standards and ways of working.",
    bodyVi: "Kinh nghiệm thực tế với yêu cầu, tiêu chuẩn và cách làm việc của thị trường quốc tế.",
  },
  {
    title: "One-stop, one contact",
    titleVi: "Một cửa, một đầu mối",
    body: "Design, sourcing, QC, production and logistics under one contract.",
    bodyVi: "Thiết kế, tìm nguồn hàng, QC, sản xuất và logistics trong một hợp đồng.",
  },
  {
    title: "Transparent by default",
    titleVi: "Minh bạch mặc định",
    body: "Clear pricing, photo reports and real-time order status.",
    bodyVi: "Giá rõ ràng, báo cáo bằng hình ảnh và tình trạng đơn hàng theo thời gian thực.",
  },
] as const;

const VALUES = [
  {
    title: "Young",
    titleVi: "Trẻ",
    body: "Fresh energy and ideas — ready to rethink how the work gets done.",
    bodyVi: "Năng lượng và ý tưởng mới — sẵn sàng làm lại cách làm việc cho đúng.",
  },
  {
    title: "Dynamic",
    titleVi: "Năng động",
    body: "Move fast and reshape the plan when the order demands it.",
    bodyVi: "Di chuyển nhanh và chỉnh lại kế hoạch khi đơn hàng đòi hỏi.",
  },
  {
    title: "Hardworking",
    titleVi: "Chịu khó",
    body: "On the factory floor — inspect in person and close every loop.",
    bodyVi: "Có mặt tại nhà máy — kiểm tra tận nơi và khép mọi vòng việc.",
  },
  {
    title: "Loyal",
    titleVi: "Trung thành",
    body: "Long-term with partners; client outcomes before convenience.",
    bodyVi: "Gắn dài hạn với đối tác; kết quả khách hàng trước sự tiện lợi.",
  },
  {
    title: "Transparent",
    titleVi: "Minh bạch",
    body: "Open pricing, candid reports — no black boxes in the chain.",
    bodyVi: "Giá mở, báo cáo thẳng — không hộp đen trong chuỗi.",
  },
] as const;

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

/** Drop a Hubs homepage block by section marker (light / gray / dark-grey wrappers). */
export function stripHomeSection(body: string, marker: string) {
  const idAt = body.indexOf(marker);
  if (idAt < 0) return body;
  const light = body.lastIndexOf('<div class="section--background-light">', idAt);
  const gray = body.lastIndexOf('<div class="section--background-gray">', idAt);
  const dark = body.lastIndexOf('<div class="section--dark-grey"', idAt);
  const wrapStart = Math.max(light, gray, dark);
  if (wrapStart < 0) return body;
  const end = findMatchingDivEnd(body, wrapStart);
  if (end < 0) return body;
  return `${body.slice(0, wrapStart)}${body.slice(end)}`;
}

export function customerQualityHtml() {
  const reasons = REASONS.map(
    (item) =>
      `<div class="dynex-quality__reason">${CHECK}<div><h3${viAttr(item.titleVi)}>${item.title}</h3><p${viAttr(item.bodyVi)}>${item.body}</p></div></div>`,
  ).join("");
  return `<section id="quality" class="dynex-quality">
  <div class="dynex-quality__wrap dynex-quality__row">
    <div class="dynex-quality__left">
      <p class="dynex-eyebrow dynex-eyebrow--on-dark"${viAttr("Vì sao chọn DYNEX")}>Why DYNEX</p>
      <h2${viAttr("Có mặt tại châu Á. Theo đúng chuẩn của bạn.")}>On the ground in Asia. Aligned with your standards.</h2>
      <div class="dynex-quality__reasons">${reasons}</div>
    </div>
    <aside class="dynex-quality__panel">
      <p class="dynex-eyebrow dynex-eyebrow--on-dark"${viAttr("Chất lượng minh bạch")}>Transparent quality</p>
      <h3${viAttr("Thấy rõ hàng hóa của bạn trước khi xuất")}>See exactly what you get before it ships</h3>
      <p${viAttr("Mỗi đơn hàng đều có báo cáo kiểm tra bằng hình ảnh. Các vấn đề được theo dõi đến khi khép lại, và nhà cung cấp được chấm điểm bằng scorecard.")}>Every order comes with photo-based inspection reports. Issues are followed up until closed, and suppliers are rated on a scorecard.</p>
      <div class="dynex-quality__ph"><img src="/images/brand/dynex-qc-inspector.jpg" alt="DYNEX QC inspector checking parts with a digital caliper" width="640" height="360" loading="lazy" decoding="async" /></div>
      <a class="dynex-quality__btn" href="/contact/"${viAttr("Yêu cầu báo cáo QC mẫu")}>Request a Sample QC Report</a>
    </aside>
  </div>
</section>`;
}

export function customerMottoHtml() {
  const values = VALUES.map(
    (item) =>
      `<div class="dynex-motto-band__val"><h3${viAttr(item.titleVi)}>${item.title}</h3><p${viAttr(item.bodyVi)}>${item.body}</p></div>`,
  ).join("");
  return `<section id="motto" class="dynex-motto-band" aria-label="Our motto">
  <div class="dynex-motto-band__wrap">
    <div class="dynex-motto-band__top">
      <div class="dynex-motto-band__a">
        <p class="dynex-eyebrow dynex-eyebrow--on-dark"${viAttr("Phương châm của chúng tôi")}>Our motto</p>
        <p class="dynex-motto-band__q"${viAttr("Trẻ · Năng động · Chịu khó · Trung thành · Minh bạch")}>${company.motto}</p>
      </div>
      <p class="dynex-motto-band__b"${viAttr("DYNEX = <b>Dynamis</b> (sức mạnh) + <b>Nexus</b> (kết nối) — lực kết nối nhà sản xuất Đông Nam Á với thương hiệu toàn cầu.")}>DYNEX = <b>Dynamis</b> (power) + <b>Nexus</b> (connection) — the force linking Southeast Asian makers to global brands.</p>
    </div>
    <div class="dynex-motto-band__vals">${values}</div>
  </div>
</section>`;
}

/** Home quote band — white card after motto (not the Hubs dark CTA). */
export function customerHomeContactCtaHtml() {
  return `<section id="contact" class="dynex-contact-cta" aria-label="Request a quote">
  <div class="dynex-contact-cta__wrap">
    <div class="dynex-contact-cta__box">
      <h2${viAttr("Bạn có ý tưởng hoặc bản vẽ sản phẩm?<br>Gửi cho chúng tôi.")}>Have a product idea or drawing?<br>Send it to us.</h2>
      <a class="dynex-contact-cta__btn" href="/contact/"${viAttr("Yêu cầu báo giá")}>Request a Quote</a>
    </div>
  </div>
</section>`;
}

/** Plant gallery → `#about` with How-we-work-style head. */
export function applyAboutSection(html: string) {
  const marker = 'id="gallery-manufacturing-partners"';
  if (!html.includes(marker)) return html;
  let next = html.replace(marker, 'id="about"');
  const leadAt = next.indexOf('id="about"');
  if (leadAt < 0) return next;
  const h2Re = /<h2\b[^>]*id="meet-our-vetted-network-of-specialized-manufacturing-partners"[^>]*>[\s\S]*?<\/h2>/i;
  const sliceStart = next.lastIndexOf('<div class="section__lead">', leadAt + 80);
  if (sliceStart < 0) return next;
  const leadEnd = findMatchingDivEnd(next, sliceStart);
  if (leadEnd < 0) return next;
  const lead = next.slice(sliceStart, leadEnd);
  if (lead.includes("dynex-eyebrow")) return next;
  const replaced = lead.replace(
    h2Re,
    `<p class="dynex-eyebrow"${viAttr("Giới thiệu")}>About</p><h2${viAttr("Có mặt tại Đông Nam Á")}>On the ground in Southeast Asia</h2>`,
  );
  return `${next.slice(0, sliceStart)}${replaced}${next.slice(leadEnd)}`;
}

/** Products lead: eyebrow Products + keep Categories h2 (drop long sub for head parity). */
export function applyProductsHead(html: string) {
  const idAt = html.indexOf('id="products"');
  if (idAt < 0) return html;
  const leadAt = html.indexOf('<div class="section__lead">', idAt);
  if (leadAt < 0 || leadAt - idAt > 400) return html;
  const leadEnd = findMatchingDivEnd(html, leadAt);
  if (leadEnd < 0) return html;
  const lead = html.slice(leadAt, leadEnd);
  if (lead.includes("dynex-eyebrow")) return html;
  const nextLead = `<div class="section__lead">
<p class="dynex-eyebrow"${viAttr("Sản phẩm")}>Products</p>
<h2 id="specialist-industries"${viAttr("Những nhóm hàng chúng tôi nắm rõ")}>Categories we know inside out</h2>
</div>`;
  return `${html.slice(0, leadAt)}${nextLead}${html.slice(leadEnd)}`;
}

/**
 * Home anchors: Why DYNEX + motto + quote CTA.
 * Strips Hubs quality / Dynamis / mid-page quote / Hubs dark CTA (replaced by dynex-contact-cta).
 */
export function applyHomeQualityMottoContact(html: string) {
  let next = stripHomeSection(html, 'id="the-hubs-standard-home"');
  next = stripHomeSection(next, 'id="the-easy-way-to-start-production"');
  next = stripHomeSection(next, 'id="instant-online-quotes-home"');
  next = stripHomeSection(next, 'id="production-manufacturing-infographic"');
  next = stripHomeSection(next, 'id="join-100000-businesses"');
  next = stripHomeSection(next, 'h3d-component-name="Put your parts into production today"');
  next = stripHomeSection(next, "content-cta-block--full-width-dark");

  if (!next.includes('id="quality"')) {
    const productsAt = next.indexOf('id="products"');
    if (productsAt >= 0) {
      const wrapStart = next.lastIndexOf('<div class="section--background-light">', productsAt);
      if (wrapStart >= 0) {
        next = `${next.slice(0, wrapStart)}${customerQualityHtml()}${next.slice(wrapStart)}`;
      }
    } else {
      next = `${next}${customerQualityHtml()}`;
    }
  }

  if (!next.includes('id="motto"')) {
    const productsSection = next.indexOf('id="products"');
    if (productsSection >= 0) {
      const start = next.lastIndexOf('<div class="section--background-light">', productsSection);
      const end = start >= 0 ? findMatchingDivEnd(next, start) : -1;
      if (end >= 0) {
        next = `${next.slice(0, end)}${customerMottoHtml()}${next.slice(end)}`;
      } else {
        next = `${next}${customerMottoHtml()}`;
      }
    } else {
      next = `${next}${customerMottoHtml()}`;
    }
  }

  if (!next.includes('id="contact"') && !next.includes("dynex-contact-cta")) {
    const mottoAt = next.indexOf('id="motto"');
    if (mottoAt >= 0) {
      const secStart = next.lastIndexOf("<section", mottoAt);
      const secEnd = secStart >= 0 ? next.indexOf("</section>", mottoAt) : -1;
      if (secEnd >= 0) {
        const insertAt = secEnd + "</section>".length;
        next = `${next.slice(0, insertAt)}${customerHomeContactCtaHtml()}${next.slice(insertAt)}`;
      } else {
        next = `${next}${customerHomeContactCtaHtml()}`;
      }
    } else {
      next = `${next}${customerHomeContactCtaHtml()}`;
    }
  }

  return next;
}
