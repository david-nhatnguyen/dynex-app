import { company } from "@/content/dynex";
import { viAttr } from "./dynex-lang";

const LINES = [
  {
    n: "01",
    href: "/services/sourcing-qa/",
    title: "Sourcing & Quality Assurance",
    titleVi: "Tìm nguồn hàng & Đảm bảo chất lượng",
    body: "We find and qualify the right factories, follow orders and run inline and pre-shipment QC.",
    bodyVi: "Chúng tôi tìm và thẩm định nhà máy phù hợp, theo dõi đơn hàng, kiểm tra trong chuyền và trước khi xuất.",
  },
  {
    n: "02",
    href: "/services/logistics/",
    title: "Logistic Services",
    titleVi: "Dịch vụ Logistics",
    body: "Consolidation, booking, documents and tracking to your destination.",
    bodyVi: "Gom hàng, booking, chứng từ và theo dõi lô hàng đến nơi nhận.",
  },
  {
    n: "03",
    href: "/services/product-design/",
    title: "Product Design & Improvement",
    titleVi: "Thiết kế & Cải tiến sản phẩm",
    body: "New designs and value engineering for better quality and cost.",
    bodyVi: "Thiết kế mới và cải tiến để tăng chất lượng, giảm chi phí.",
  },
  {
    n: "04",
    href: "/services/oem-odm/",
    title: "OEM & ODM",
    titleVi: "OEM & ODM",
    body: "Production to your drawings, or DYNEX designs under your label.",
    bodyVi: "Sản xuất theo bản vẽ của bạn, hoặc mẫu DYNEX gắn nhãn của bạn.",
  },
] as const;

const VALUES = [
  {
    title: "Young",
    titleVi: "Trẻ",
    body: "Fresh thinking and energy, open to new ways of working.",
    bodyVi: "Tư duy và năng lượng mới, cởi mở với cách làm mới.",
  },
  {
    title: "Dynamic",
    titleVi: "Năng động",
    body: "We act fast and adapt to what each order needs.",
    bodyVi: "Hành động nhanh và thích ứng theo từng đơn hàng.",
  },
  {
    title: "Hardworking",
    titleVi: "Chịu khó",
    body: "We go to the factory, check in person and follow through.",
    bodyVi: "Đến tận nhà máy, kiểm tra tận nơi và theo đến cùng.",
  },
  {
    title: "Loyal",
    titleVi: "Trung thành",
    body: "We stay with our partners and put our clients' interests first.",
    bodyVi: "Gắn bó với đối tác và đặt lợi ích khách hàng lên trước.",
  },
  {
    title: "Transparent",
    titleVi: "Minh bạch",
    body: "Clear pricing, honest reports and open communication.",
    bodyVi: "Giá rõ ràng, báo cáo trung thực và trao đổi cởi mở.",
  },
] as const;

/** Customer about.html structure, Dynex chrome classes. */
export function customerAboutHtml() {
  const years = company.stats.years;
  const lines = LINES.map(
    (item) =>
      `<li><b>${item.n}</b><div><h3><a class="dynex-about__line-link" href="${item.href}"${viAttr(item.titleVi)}>${item.title}</a></h3><p${viAttr(item.bodyVi)}>${item.body}</p></div></li>`,
  ).join("");
  const values = VALUES.map(
    (item) =>
      `<div class="dynex-about__val"><h3${viAttr(item.titleVi)}>${item.title}</h3><p${viAttr(item.bodyVi)}>${item.body}</p></div>`,
  ).join("");

  return `<div class="dynex-about">
<section class="dynex-phero" aria-label="About DYNEX">
  <div class="dynex-phero__wrap">
    <p class="dynex-eyebrow dynex-eyebrow--on-dark"${viAttr("Về DYNEX")}>About DYNEX</p>
    <h1${viAttr("Sức mạnh kết nối giữa nhà sản xuất Đông Nam Á và thương hiệu toàn cầu")}>The power of connection between Southeast Asian makers and global brands</h1>
    <p class="dynex-phero__sub"${viAttr("DYNEX là đối tác tìm nguồn hàng và chất lượng có trụ sở tại TP. Hồ Chí Minh, phục vụ khách hàng trên toàn thế giới.")}>DYNEX is a sourcing and quality partner based in Ho Chi Minh City, serving buyers worldwide.</p>
  </div>
</section>

<section class="dynex-about__who">
  <div class="dynex-about__wrap dynex-about__two">
    <div class="dynex-about__prose">
      <h2${viAttr("Chúng tôi là ai")}>Who we are</h2>
      <p${viAttr("DYNEX tìm và giới thiệu nhà máy phù hợp cho khách hàng quốc tế, tham gia đàm phán giá khi khách hàng muốn, theo dõi từng đơn hàng và thúc đẩy giao hàng đúng hạn. Chúng tôi cũng kiểm tra chất lượng trong chuyền và trước khi xuất, để bạn thấy tình trạng thật của hàng hóa trước khi giao.")}>DYNEX finds and introduces the right factories to international buyers, joins price negotiation when the buyer wants us to, follows each order and pushes for on-time delivery. We also carry out inline and pre-shipment quality control, so you see the real condition of your goods before they ship.</p>
      <p${viAttr(`Đội ngũ của chúng tôi có ${years} năm kinh nghiệm tìm nguồn hàng cho khách hàng toàn cầu.`)}>Our team brings ${years} years of hands-on experience sourcing for global buyers.</p>
    </div>
    <aside class="dynex-about__namebox">
      <p class="dynex-eyebrow"${viAttr("Tên DYNEX có ý nghĩa gì?")}>What does the name mean?</p>
      <p class="dynex-about__big">DYN<span class="dynex-about__amis">amis</span> + N<span class="dynex-about__ex">EX</span><span class="dynex-about__us">us</span></p>
      <p${viAttr("<b>Dynamis</b> (tiếng Hy Lạp) nghĩa là sức mạnh và năng lực. <b>Nexus</b> (tiếng Latin) nghĩa là kết nối. Chữ X cuối là điểm giao nhau của cả hai: nét xanh là kết nối, mũi tên cam là tăng trưởng.")}><b>Dynamis</b> (Greek) means power and capability. <b>Nexus</b> (Latin) means connection. The final X is the point where the two cross: the blue stroke is connection, the orange arrow is growth.</p>
    </aside>
  </div>
</section>

<section class="dynex-about__biz">
  <div class="dynex-about__wrap dynex-about__two">
    <div class="dynex-about__biz-head">
      <p class="dynex-eyebrow dynex-eyebrow--on-dark"${viAttr("Chúng tôi làm gì")}>What we do</p>
      <h2${viAttr("Bốn mảng hoạt động")}>Four lines of business</h2>
    </div>
    <ul class="dynex-about__lines">${lines}</ul>
  </div>
</section>

<section class="dynex-about__values">
  <div class="dynex-about__wrap">
    <div class="dynex-about__values-head">
      <p class="dynex-eyebrow"${viAttr("Giá trị của chúng tôi")}>Our values</p>
      <h2${viAttr("Trẻ · Năng động · Chịu khó · Trung thành · Minh bạch")}>${company.motto}</h2>
    </div>
    <div class="dynex-about__vals">${values}</div>
  </div>
</section>

<section class="dynex-contact-cta dynex-about__cta">
  <div class="dynex-contact-cta__wrap">
    <div class="dynex-contact-cta__box">
      <h2${viAttr("Hãy trao đổi về sản phẩm tiếp theo của bạn.")}>Let's talk about your next product.</h2>
      <a class="dynex-contact-cta__btn" href="/contact/"${viAttr("Liên hệ chúng tôi")}>Contact Us</a>
    </div>
  </div>
</section>
</div>`;
}

/** Replace Hubs about body with customer structure; keep header/footer. */
export function applyCustomerAbout(body: string) {
  const headerEnd = body.indexOf("</header>");
  const footerStart = body.search(/<footer\b/i);
  if (headerEnd < 0 || footerStart < 0 || footerStart <= headerEnd) return body;
  return `${body.slice(0, headerEnd + "</header>".length)}${customerAboutHtml()}${body.slice(footerStart)}`;
}
