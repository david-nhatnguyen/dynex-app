import { viAttr } from "./dynex-lang";

const CHECK = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F26B1D" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 12 10 18 20 6"/></svg>`;

type ServiceBlock = {
  id: string;
  n: string;
  alt: boolean;
  title: string;
  titleVi: string;
  lead: string;
  leadVi: string;
  checks: { en: string; vi: string }[];
  receive: string;
  receiveVi: string;
};

const BLOCKS: ServiceBlock[] = [
  {
    id: "s1",
    n: "01",
    alt: false,
    title: "Sourcing & Quality Assurance",
    titleVi: "Tìm nguồn hàng & Đảm bảo chất lượng",
    lead: "From finding the right factory to checking the goods before they ship.",
    leadVi: "Từ việc tìm đúng nhà máy đến kiểm tra hàng trước khi xuất.",
    checks: [
      { en: "Find new factories for your product in Vietnam and Southeast Asia", vi: "Tìm nhà máy mới cho sản phẩm của bạn tại Việt Nam và Đông Nam Á" },
      { en: "Audit and qualify suppliers: capacity, equipment, quality system and working conditions", vi: "Đánh giá và thẩm định nhà cung cấp: năng lực, thiết bị, hệ thống chất lượng và điều kiện làm việc" },
      { en: "Collect and compare quotations, and join price negotiation when you want us to", vi: "Thu thập, so sánh báo giá và tham gia đàm phán giá khi bạn muốn" },
      { en: "Arrange samples, pre-production approval and trial runs", vi: "Tổ chức làm mẫu, duyệt mẫu trước sản xuất và chạy thử" },
      { en: "Follow every order: schedule, progress updates and on-time delivery", vi: "Theo dõi từng đơn hàng: tiến độ, cập nhật tình hình và giao hàng đúng hạn" },
      { en: "In-production and pre-shipment inspection with photo reports, and testing arranged to your standards", vi: "Kiểm tra trong sản xuất và trước khi xuất hàng, có báo cáo hình ảnh, và thử nghiệm theo tiêu chuẩn của bạn" },
      { en: "Supplier scorecards, with issues followed up until closed", vi: "Bảng điểm nhà cung cấp, theo dõi vấn đề đến khi khép lại" },
    ],
    receive: "Factory shortlist · audit report · quotation comparison · inspection photo report",
    receiveVi: "Danh sách nhà máy · báo cáo đánh giá · bảng so sánh báo giá · báo cáo kiểm tra bằng hình ảnh",
  },
  {
    id: "s2",
    n: "02",
    alt: true,
    title: "Logistic Services",
    titleVi: "Dịch vụ Logistics",
    lead: "One shipment, one contact, from several factories to your warehouse.",
    leadVi: "Một lô hàng, một đầu mối, từ nhiều nhà máy đến kho của bạn.",
    checks: [
      { en: "Consolidate goods from several suppliers into one shipment", vi: "Gom hàng từ nhiều nhà cung cấp thành một lô hàng" },
      { en: "Book sea freight (FCL / LCL) or air freight", vi: "Đặt booking vận chuyển đường biển (FCL / LCL) hoặc đường hàng không" },
      { en: "Prepare export documents: commercial invoice, packing list and others as required", vi: "Chuẩn bị chứng từ xuất khẩu: hóa đơn thương mại, packing list và các giấy tờ khác theo yêu cầu" },
      { en: "Support export customs clearance in Vietnam", vi: "Hỗ trợ thủ tục hải quan xuất khẩu tại Việt Nam" },
      { en: "Packing, carton marking and labeling to your requirements", vi: "Đóng gói, ký hiệu thùng và dán nhãn theo yêu cầu của bạn" },
      { en: "Quote by EXW, FOB or delivered terms, whichever suits you", vi: "Báo giá theo EXW, FOB hoặc giao tận nơi, tùy bạn chọn" },
      { en: "Track the shipment and update you until it arrives", vi: "Theo dõi lô hàng và cập nhật cho bạn đến khi hàng đến nơi" },
    ],
    receive: "Booking confirmation · complete document set · shipment tracking updates",
    receiveVi: "Xác nhận booking · bộ chứng từ đầy đủ · cập nhật theo dõi lô hàng",
  },
  {
    id: "s3",
    n: "03",
    alt: false,
    title: "Product Design & Improvement",
    titleVi: "Thiết kế & Cải tiến sản phẩm",
    lead: "From an idea or a sample to a design that is ready to produce.",
    leadVi: "Từ ý tưởng hoặc mẫu đến thiết kế sẵn sàng sản xuất.",
    checks: [
      { en: "Turn your idea, sketch or sample into 2D and 3D drawings", vi: "Biến ý tưởng, phác thảo hoặc mẫu của bạn thành bản vẽ 2D và 3D" },
      { en: "Design to your brief: function, size, material and target cost", vi: "Thiết kế theo yêu cầu: công năng, kích thước, vật liệu và giá mục tiêu" },
      { en: "Make prototypes and samples, with design review before production", vi: "Làm mẫu thử và mẫu, rà soát thiết kế trước khi sản xuất" },
      { en: "Value engineering: lower cost without lowering rated performance", vi: "Cải tiến giá trị: giảm chi phí mà không giảm hiệu năng định mức" },
      { en: "Suggest alternative materials and processes that are easier to make", vi: "Đề xuất vật liệu và quy trình thay thế dễ sản xuất hơn" },
      { en: "Mold and tooling design, and review of existing molds", vi: "Thiết kế khuôn, dụng cụ và rà soát khuôn hiện có" },
      { en: "Packaging and label design", vi: "Thiết kế bao bì và nhãn" },
    ],
    receive: "Drawings and 3D files · samples · cost-saving proposal",
    receiveVi: "Bản vẽ và file 3D · mẫu · đề xuất tiết kiệm chi phí",
  },
  {
    id: "s4",
    n: "04",
    alt: true,
    title: "OEM & ODM",
    titleVi: "OEM & ODM",
    lead: "Two ways to work with us. Both under your brand.",
    leadVi: "Hai cách hợp tác với chúng tôi. Cả hai đều dưới thương hiệu của bạn.",
    checks: [
      { en: "OEM: we produce to your drawings, specifications and brand", vi: "OEM: chúng tôi sản xuất theo bản vẽ, thông số và thương hiệu của bạn" },
      { en: "ODM: choose a DYNEX-developed design and put your label on it", vi: "ODM: chọn mẫu do DYNEX phát triển và gắn nhãn của bạn" },
      { en: "Develop to your request, or use one-point sourcing for items you already have", vi: "Phát triển theo yêu cầu của bạn, hoặc tìm nguồn một đầu mối cho sản phẩm bạn đã có" },
      { en: "Match each product to the right factory", vi: "Chọn đúng nhà máy cho từng sản phẩm" },
      { en: "Build and manage molds and fixtures", vi: "Chế tạo và quản lý khuôn, đồ gá" },
      { en: "Custom branding: logo, packaging, labels and manuals", vi: "Thương hiệu riêng: logo, bao bì, nhãn và hướng dẫn sử dụng" },
      { en: "Pilot run, then mass production with order follow-up", vi: "Chạy thử, sau đó sản xuất hàng loạt có theo dõi đơn hàng" },
      { en: "Your designs stay confidential, with NDA on request", vi: "Thiết kế của bạn được bảo mật, ký NDA nếu bạn yêu cầu" },
    ],
    receive: "Finished goods under your label · full production and inspection records",
    receiveVi: "Hàng hoàn chỉnh mang nhãn của bạn · hồ sơ sản xuất và kiểm tra đầy đủ",
  },
];

function encode(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function blockHtml(block: ServiceBlock) {
  const checks = block.checks
    .map((item) => `<li>${CHECK}<span${viAttr(item.vi)}>${encode(item.en)}</span></li>`)
    .join("");
  const alt = block.alt ? " dynex-svc--alt" : "";
  return `<section id="${block.id}" class="dynex-svc${alt}">
  <div class="dynex-svc__wrap dynex-svc__two">
    <div class="dynex-svc__head">
      <p class="dynex-svc__num">${block.n}</p>
      <h2${viAttr(block.titleVi)}>${encode(block.title)}</h2>
      <p class="dynex-svc__lead"${viAttr(block.leadVi)}>${encode(block.lead)}</p>
    </div>
    <div class="dynex-svc__body">
      <p class="dynex-svc__mini"${viAttr("Chúng tôi có thể làm gì")}>What we can do</p>
      <ul class="dynex-svc__checks">${checks}</ul>
      <div class="dynex-svc__recv"><b${viAttr("Bạn nhận được")}>You receive</b><span${viAttr(block.receiveVi)}>${encode(block.receive)}</span></div>
    </div>
  </div>
</section>`;
}

/** Customer services.html structure, Dynex chrome classes. */
export function customerServicesPageHtml() {
  return `<div class="dynex-services-page">
<section class="dynex-phero" aria-label="Services">
  <div class="dynex-phero__wrap">
    <p class="dynex-eyebrow dynex-eyebrow--on-dark"${viAttr("Dịch vụ")}>Services</p>
    <h1${viAttr("Bốn dịch vụ, một đối tác chịu trách nhiệm")}>Four services, one accountable partner</h1>
    <p class="dynex-phero__sub"${viAttr("Dùng một dịch vụ hoặc cả bốn. Đội ngũ của chúng tôi theo sát sản phẩm của bạn từ ý tưởng đến giao hàng, với báo cáo rõ ràng ở mỗi bước.")}>Use one service or all four. Our team follows your product from idea to delivery, with clear reports at every step.</p>
  </div>
</section>
${BLOCKS.map(blockHtml).join("")}
<section class="dynex-services-page__cta">
  <div class="dynex-services-page__cta-wrap">
    <h2${viAttr("Bạn chưa chắc cần dịch vụ nào?")}>Not sure which service you need?</h2>
    <p${viAttr("Hãy cho chúng tôi biết về sản phẩm của bạn. Chúng tôi sẽ đề xuất điểm bắt đầu phù hợp.")}>Tell us about your product. We will suggest the right starting point.</p>
    <a class="dynex-contact-cta__btn" href="/contact/"${viAttr("Nhận báo giá")}>Get a Quote</a>
  </div>
</section>
</div>`;
}

/** Replace Hubs services index body with customer structure; keep header/footer. */
export function applyCustomerServicesPage(body: string) {
  const headerEnd = body.indexOf("</header>");
  const footerStart = body.search(/<footer\b/i);
  if (headerEnd < 0 || footerStart < 0 || footerStart <= headerEnd) return body;
  return `${body.slice(0, headerEnd + "</header>".length)}${customerServicesPageHtml()}${body.slice(footerStart)}`;
}
