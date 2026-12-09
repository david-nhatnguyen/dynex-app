import { company } from "@/content/dynex";
import { viAttr } from "./dynex-lang";

function encode(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

const CATEGORIES = [
  { en: "Lawn & Garden", vi: "Sân vườn" },
  { en: "Towing", vi: "Kéo xe (Towing)" },
  { en: "Cargo Management", vi: "Chằng buộc hàng hóa" },
  { en: "Plastic Injection Molding", vi: "Ép nhựa" },
  { en: "Tool Design", vi: "Thiết kế khuôn & dụng cụ" },
  { en: "Other", vi: "Khác" },
] as const;

/** Customer contact.html structure, Dynex chrome + /api/rfq. */
export function customerContactPageHtml() {
  const hours = "Mon–Fri, 8:00 – 17:00 (GMT+7)";
  const hoursVi = "Thứ 2–Thứ 6, 8:00 – 17:00 (GMT+7)";
  const options = CATEGORIES.map(
    (item) => `<option value="${encode(item.en)}"${viAttr(item.vi)}>${encode(item.en)}</option>`,
  ).join("");

  return `<div class="dynex-contact-page">
<section class="dynex-phero" aria-label="Contact">
  <div class="dynex-phero__wrap">
    <p class="dynex-eyebrow dynex-eyebrow--on-dark"${viAttr("Liên hệ")}>Contact</p>
    <h1${viAttr("Bạn có ý tưởng hoặc bản vẽ sản phẩm?")}>Have a product idea or drawing?</h1>
    <p class="dynex-phero__sub"${viAttr(`Hãy gửi cho chúng tôi. Đội ngũ sẽ xem xét yêu cầu và phản hồi trong vòng ${company.replyHours} giờ.`)}>Send it to us. Our team will review your request and reply within ${company.replyHours} hours.</p>
  </div>
</section>

<section class="dynex-contact-page__main">
  <div class="dynex-contact-page__wrap dynex-contact-page__two">
    <div class="dynex-contact-page__info">
      <h2${viAttr("Nhận báo giá")}>Get a quote</h2>
      <p class="dynex-contact-page__lead"${viAttr("Cho chúng tôi biết bạn muốn sản xuất gì. Một bản vẽ, ảnh mẫu hoặc đường dẫn là đủ để bắt đầu.")}>Tell us what you want to make. A drawing, a sample photo or a link is enough to start.</p>
      <div class="dynex-contact-page__rows">
        <p><b${viAttr("Email:")}>Email:</b> <a href="mailto:${company.email}">${company.email}</a></p>
        <p><b${viAttr("Điện thoại / WhatsApp:")}>Phone / WhatsApp:</b> <a href="tel:${company.phoneHref}">${company.phone}</a></p>
        <p><b${viAttr("Văn phòng:")}>Office:</b> <span${viAttr("Tầng 8, 36 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, Việt Nam")}>${encode(company.address)}</span></p>
        <p><b${viAttr("Giờ làm việc:")}>Hours:</b> <span${viAttr(hoursVi)}>${hours}</span></p>
      </div>
    </div>

    <form class="dynex-rfq" name="rfq" method="POST" action="/api/rfq/" enctype="multipart/form-data">
      <p class="dynex-rfq__hp"><label>Do not fill: <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="dynex-rfq__row">
        <label><span${viAttr("Họ và tên")}>Full name</span><input type="text" name="name" required autocomplete="name"></label>
        <label><span${viAttr("Công ty")}>Company</span><input type="text" name="company" autocomplete="organization"></label>
      </div>
      <div class="dynex-rfq__row">
        <label><span${viAttr("Email công việc")}>Work email</span><input type="email" name="email" required autocomplete="email"></label>
        <label><span${viAttr("Nhóm sản phẩm")}>Product category</span><select name="category" required>${options}</select></label>
      </div>
      <div class="dynex-rfq__row">
        <label><span${viAttr("Số lượng dự kiến")}>Estimated quantity</span><input type="text" name="quantity" required></label>
        <label><span${viAttr("Giá mục tiêu (USD)")}>Target price (USD)</span><input type="text" name="target_price"></label>
      </div>
      <label><span${viAttr("Tải lên bản vẽ hoặc thông số (PDF, STEP, DWG)")}>Upload drawing or spec (PDF, STEP, DWG)</span><input type="file" name="file" accept=".pdf,.step,.stp,.dwg,.dxf,image/*"></label>
      <label><span${viAttr("Chi tiết dự án")}>Project details</span><textarea name="details" rows="4"></textarea></label>
      <button class="dynex-rfq__submit" type="submit"${viAttr("Gửi yêu cầu")}>Send Request</button>
    </form>
  </div>
</section>
</div>`;
}

/** Replace Hubs contact body with customer structure; keep header/footer. */
export function applyCustomerContact(body: string) {
  const headerEnd = body.indexOf("</header>");
  const footerStart = body.search(/<footer\b/i);
  if (headerEnd < 0 || footerStart < 0 || footerStart <= headerEnd) return body;
  return `${body.slice(0, headerEnd + "</header>".length)}${customerContactPageHtml()}${body.slice(footerStart)}`;
}
