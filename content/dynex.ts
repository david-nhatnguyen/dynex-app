export type Locale = "en" | "vi";

/**
 * Customer brand tokens from `not_commit/customer-style/dynex-website 3/css/style.css`.
 * Khách: gam chủ đạo **Orange / Blue / Black** — Black = navy `#0E1B2C` (không `#000`).
 * Cream/bg = supporting surface, không thuộc triad chủ đạo.
 */
export const theme = {
  navy: "#0e1b2c",
  navy2: "#17293f",
  orange: "#f26b1d",
  orange2: "#f58a4b",
  blue: "#2f80c8",
  blue2: "#1f5f99",
  bg: "#f6f5f1",
  bg2: "#eceae3",
  ink2: "#46505e",
  muted: "#5e6877",
  line: "#dcd9d0",
  rust: "#b8480c",
  onDark: "#bfcbda",
  ruleDark: "#22364f",
  /** Aliases used by older Dynex code */
  cream: "#f6f5f1",
  photo: "#eceae3",
} as const;

/** Dominant triad locked by customer feedback. */
export const brandTriad = {
  orange: theme.orange,
  blue: theme.blue,
  black: theme.navy,
} as const;

export const homepageSections = [
  "header",
  "hero",
  "services",
  "how-we-work",
  "products",
  "why",
  "motto",
  "quote",
  "footer",
] as const;

export const quoteFields = [
  "fullName",
  "company",
  "email",
  "category",
  "quantity",
  "targetPrice",
  "drawing",
  "details",
] as const;

export const company = {
  name: "DYNEX",
  legalName: "DYNEX Joint Stock Company",
  tagline: "Dynamic Power · Trusted Connection",
  motto: "Young · Dynamic · Hardworking · Loyal · Transparent",
  meaning:
    "DYNEX = Dynamis (power) + Nexus (connection): the power of connection between Southeast Asian makers and American brands.",
  domain: "www.dynex.vn",
  email: "sales@dynex.vn",
  phone: "+84 28 7300 1846",
  phoneHref: "+842873001846",
  address: "Level 8, 36 Nguyen Hue, Ben Nghe, District 1, Ho Chi Minh City, Vietnam",
  replyHours: 24,
  stats: {
    factories: 48,
    years: 12,
    categories: 5,
    contacts: 1,
  },
};

export type Service = {
  slug: string;
  order: number;
  en: { name: string; summary: string; points: string[] };
  vi: { name: string; summary: string; points: string[] };
};

export const services: Service[] = [
  {
    slug: "sourcing-qa",
    order: 1,
    en: {
      name: "Sourcing & Quality Assurance",
      summary:
        "Factory search, audits and supplier qualification. IPQC and final inspections. NCR/SCAR follow-up and supplier scorecards.",
      points: [
        "Shortlist audited factories in Vietnam and Southeast Asia within 5 business days.",
        "Incoming, in-process (IPQC) and final random inspection with photos.",
        "NCR and SCAR stay open until the corrective action is closed.",
        "Each factory keeps a scorecard used on the next order.",
      ],
    },
    vi: {
      name: "Tìm nguồn & đảm bảo chất lượng",
      summary: "Tìm nhà máy, đánh giá và kiểm hàng. Theo dõi NCR/SCAR và bảng điểm nhà cung cấp.",
      points: [
        "Danh sách nhà máy đã audit trong 5 ngày làm việc.",
        "Kiểm đầu vào, IPQC và kiểm cuối có ảnh.",
        "NCR/SCAR chỉ đóng khi hành động khắc phục xong.",
      ],
    },
  },
  {
    slug: "logistics",
    order: 2,
    en: {
      name: "Logistic Services",
      summary:
        "Multi-supplier consolidation, booking, export documents and shipment tracking to your US warehouse.",
      points: [
        "Consolidate several factories into one shipment.",
        "Booking, commercial invoice, packing list and export documents.",
        "Sample ocean transit to the US West Coast: 28–35 days after the vessel departs.",
        "Tracking from the factory door to your US warehouse.",
      ],
    },
    vi: {
      name: "Dịch vụ logistics",
      summary: "Gom hàng nhiều nhà máy, chứng từ xuất khẩu và theo dõi đến kho tại Mỹ.",
      points: ["Gom hàng một lô.", "Chứng từ xuất khẩu.", "Theo dõi đến kho Mỹ."],
    },
  },
  {
    slug: "product-design",
    order: 3,
    en: {
      name: "Product Design & Improvement",
      summary:
        "New designs to your brief, plus value engineering of existing items for better quality and lower cost.",
      points: [
        "Concept and updated drawings in about 10 business days.",
        "Prototype loop before tooling.",
        "Value engineering: material, draft and fastener changes that cut cost without cutting the spec.",
      ],
    },
    vi: {
      name: "Thiết kế & cải tiến sản phẩm",
      summary: "Thiết kế theo brief và tối ưu sản phẩm đang có để tốt hơn, rẻ hơn.",
      points: ["Bản vẽ cập nhật khoảng 10 ngày làm việc.", "Vòng prototype trước khi làm khuôn."],
    },
  },
  {
    slug: "oem-odm",
    order: 4,
    en: {
      name: "OEM & ODM",
      summary: "Build to your drawings and brand (OEM), or choose from DYNEX-developed designs under your label (ODM).",
      points: [
        "OEM: we build to your drawing, your brand, your packaging.",
        "ODM: start from a DYNEX design and put it under your label.",
        "Tooling quote in about 7 business days. T1 injection samples in 4–6 weeks.",
        "One contract covers design, production, QC and logistics.",
      ],
    },
    vi: {
      name: "OEM & ODM",
      summary: "Gia công theo bản vẽ của bạn (OEM) hoặc theo mẫu DYNEX gắn nhãn của bạn (ODM).",
      points: ["OEM theo bản vẽ và bao bì của khách.", "ODM từ mẫu sẵn của DYNEX.", "Báo giá khuôn khoảng 7 ngày làm việc."],
    },
  },
];

export type Product = {
  slug: string;
  order: number;
  moq: string;
  materials: string;
  en: { name: string; summary: string; skus: { code: string; name: string; use: string }[] };
  vi: { name: string; summary: string };
};

export const products: Product[] = [
  {
    slug: "lawn-garden",
    order: 1,
    moq: "500 units",
    materials: "Steel, aluminum, polypropylene",
    en: {
      name: "Lawn & Garden",
      summary: "Garden tools, watering accessories, carts and planters.",
      skus: [
        { code: "LG-CART-01", name: "Folding utility cart", use: "Retail garden center, 80 kg rated" },
        { code: "LG-AXLE-14", name: "Axle bracket", use: "Cart and spreader frames" },
      ],
    },
    vi: { name: "Sân vườn", summary: "Dụng cụ làm vườn, phụ kiện tưới, xe đẩy và chậu cây." },
  },
  {
    slug: "towing",
    order: 2,
    moq: "200 units",
    materials: "Steel, powder coat",
    en: {
      name: "Towing",
      summary: "Hitches, ball mounts, hitch pins and receivers.",
      skus: [
        { code: "TW-RCV-2", name: "2 inch receiver", use: "Class III hitch" },
        { code: "TW-BALL-25", name: "Ball mount", use: "2-5/16 inch ball, drop 2 inch" },
      ],
    },
    vi: { name: "Kéo xe (Towing)", summary: "Móc kéo, ball mount, chốt hitch và receiver." },
  },
  {
    slug: "cargo-management",
    order: 3,
    moq: "1,000 units",
    materials: "Polyester webbing, zinc hooks",
    en: {
      name: "Cargo Management",
      summary: "Ratchet straps, cargo nets, bars and anchors.",
      skus: [
        { code: "CG-STR-15", name: "15 ft ratchet strap", use: "Pickup and trailer tie-down" },
        { code: "CG-NET-46", name: "Cargo net", use: "4×6 ft truck bed" },
      ],
    },
    vi: { name: "Chằng buộc hàng hóa", summary: "Dây ratchet, lưới chằng hàng, thanh chống và điểm neo." },
  },
  {
    slug: "plastic-injection-molding",
    order: 4,
    moq: "1,000 units",
    materials: "PP, ABS, PA6, PC",
    en: {
      name: "Plastic Injection Molding",
      summary: "Molded parts, housings and technical components.",
      skus: [
        { code: "IM-HSG-ABS", name: "ABS housing", use: "Outdoor equipment cover" },
        { code: "IM-CLIP-PP", name: "PP clip", use: "Cart and tool assembly" },
      ],
    },
    vi: { name: "Ép nhựa", summary: "Chi tiết ép, vỏ và linh kiện kỹ thuật bằng nhựa." },
  },
  {
    slug: "tool-design",
    order: 5,
    moq: "Quoted per cavity",
    materials: "P20, H13",
    en: {
      name: "Tool Design",
      summary: "Mold and fixture design, built to cut cost.",
      skus: [
        { code: "TD-MOLD-P20", name: "P20 mold", use: "Production tooling up to 500k shots" },
        { code: "TD-FIX-CHK", name: "Check fixture", use: "Incoming and final inspection" },
      ],
    },
    vi: { name: "Thiết kế khuôn & dụng cụ", summary: "Thiết kế khuôn và đồ gá, tối ưu để giảm chi phí." },
  },
];

export const steps = [
  { n: 1, en: { title: "Idea / Drawing", text: "You share the product, spec or sample." }, vi: { title: "Ý tưởng / bản vẽ", text: "Bạn gửi sản phẩm, spec hoặc mẫu." } },
  { n: 2, en: { title: "Design & Improve", text: "Drawings, prototypes and cost optimization." }, vi: { title: "Thiết kế & cải tiến", text: "Bản vẽ, prototype và tối ưu giá." } },
  { n: 3, en: { title: "Factory Sourcing", text: "Audit, quotation and supplier selection." }, vi: { title: "Chọn nhà máy", text: "Audit, báo giá và chốt nhà cung cấp." } },
  { n: 4, en: { title: "Production", text: "OEM/ODM production with order follow-up." }, vi: { title: "Sản xuất", text: "Sản xuất OEM/ODM và theo dõi đơn." } },
  { n: 5, en: { title: "Quality Control", text: "IPQC, final inspection and NCR handling." }, vi: { title: "Kiểm soát chất lượng", text: "IPQC, kiểm cuối và xử lý NCR." } },
  { n: 6, en: { title: "Logistics", text: "Consolidation, export and delivery to the US." }, vi: { title: "Logistics", text: "Gom hàng, xuất khẩu và giao đến Mỹ." } },
];

export const reasons = [
  { en: { title: "On the ground in Southeast Asia", text: "Our team is at the factory, not behind a screen – direct control over every order." }, vi: { title: "Có mặt tại Đông Nam Á", text: "Đội ngũ ở nhà máy, không ngồi sau màn hình." } },
  { en: { title: "We understand US buyers", text: "Hands-on experience with US requirements, standards and ways of working." }, vi: { title: "Hiểu cách mua của Mỹ", text: "Kinh nghiệm với yêu cầu, tiêu chuẩn và cách làm việc của khách Mỹ." } },
  { en: { title: "One-stop, one contact", text: "Design, sourcing, QC, production and logistics under one contract." }, vi: { title: "Một đầu mối", text: "Thiết kế, sourcing, QC, sản xuất và logistics trong một hợp đồng." } },
  { en: { title: "Transparent by default", text: "Clear pricing, photo reports and real-time order status." }, vi: { title: "Minh bạch", text: "Giá rõ, báo cáo ảnh và trạng thái đơn." } },
];

export const nav = [
  { href: "/about/", en: "About", vi: "Giới thiệu" },
  { href: "/services/", en: "Services", vi: "Dịch vụ" },
  { href: "/contact/", en: "Contact", vi: "Liên hệ" },
] as const;

export const roles = [
  { title: "QC inspector", where: "Ho Chi Minh City", text: "Inspect goods at the factory, write photo reports, and open and track NCRs." },
  { title: "Sourcing engineer", where: "Ho Chi Minh City", text: "Find and audit factories for lawn and garden, towing, and injection molding." },
  { title: "Logistics coordinator", where: "Ho Chi Minh City", text: "Consolidate cargo, prepare export documents, and track containers to the US." },
];
