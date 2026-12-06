# dynex-app context

Source này chỉ áp cho repo `dynex-app`. Không áp rule Framer (grain, CMS, `new URL` base) của Kestrel hay Aldena.

## Đã chốt

- Brand: **Dynex** (www.dynex.vn). Next.js App Router. Preview: `pnpm dev` → `http://localhost:3456/`.
- Core pages: `/`, `/about/`, `/services/`, `/contact/`, `/thank-you/` (alias `/context/`→contact, `/thankyou/`→thank-you). Bốn trang dịch vụ: `/services/sourcing-qa/`, `/services/logistics/`, `/services/product-design/`, `/services/oem-odm/`. `/partner-network/` cùng kiểu: shell Hubs + overlay màu và copy, không header home. Slug ngoài whitelist → 404.
- Render: Hubs `site/{slug}/index.html` + overlay màu `lib/dynex-brand-colors.ts`. Không render `site/dynex/` làm page. Đổi **từng section** khi user yêu cầu.
- Ảnh `/cdn/` mà các trang core và CSS của chúng trỏ tới được track (khoảng 271 file). Phần còn lại của `site/cdn/` chỉ nằm trên máy, không đưa vào Git. `public/cdn` vẫn là symlink.
- Triad: Orange `#F26B1D` / Blue `#2F80C8` / Black = navy `#0E1B2C` (không `#000`). Cream `#F6F5F1` = nền header. SoT: `content/dynex.ts` `theme` + `brandTriad`.
- **Learn more** trên 4 thẻ home trỏ đúng path dịch vụ ở trên. Shell là HTML Hubs gốc (cnc / 3d printing / sheet metal / injection molding) đặt lại tên file, giữ layout và ảnh. Chỉ overlay màu + `applyDynexCopy`. Title/description lấy `services` trong `content/dynex.ts`.
- **Header mọi trang** `header.dynex-site`: cream, logo DYNE+X, nav About · Services · Products · How We Work · Quality · Contact, chữ navy. CTA cam + chữ navy, radius 8px. `dynex-lang` chạy trên mọi trang.
- **Footer mọi trang** `footer.dynex-foot`: nền navy, logo trắng + “Trusted Connection”, 3 cột Services / Company / Contact, dòng `© 2026 DYNEX · www.dynex.vn`. Link `#BFCBDA`, không xanh content. Không newsletter, không social, không cờ ngôn ngữ. Địa chỉ và số lấy `company` trong `content/dynex.ts`.
- **Banner mọi trang** dùng shell `dynex-hero` (navy, eyebrow, hai nút Request a Quote + Explore Services, ảnh bên phải). Home giữ nguyên hero + hàng stats. Trang khác lấy H1, đoạn đầu và ảnh hero của chính trang đó; không có hàng stats. Ảnh thiếu thì dùng `dynex-hero-products.jpg`.
- **Home hero** `dynex-hero`: nền navy, eyebrow cam uppercase + letter-spacing `.16em` (style khách), H1 Montserrat. Ghost Explore Services: viền `#5A6B82`, chữ cream. Ảnh phải `/images/brand/dynex-hero-products.jpg` — isometric 5 nhóm sản phẩm, **không người**, `object-fit: contain`, nền kem, radius 16px. Dưới hero: hàng stats `48+` nhà máy / `12` năm (`company.stats`) / `5` / `1`, số cam, nhãn on-dark. Carousel “On the ground in Southeast Asia” đổi ảnh + chú thích + bảng fact sang xưởng Việt Nam (`applyPlantGallery`, `/images/brand/dynex-plant-*.jpg`: Bình Dương, Đồng Nai, TP.HCM, Thủ Dầu Một, Long An, Cát Lái). Section capabilities trên home: 4 thẻ dùng ảnh studio `/images/brand/dynex-service-{sourcing,logistics,design,oem}.jpg`, crop giữa khung. Không có chữ trên ảnh: mọi `u-anchor-overlay` bị xóa chữ ở `loadDocument` (mọi trang), và CSS brand không tô xanh class đó. Badge Trustpilot trên ảnh hero cũng bị gỡ (script widget đã bỏ, chữ fallback bị tô xanh). Tên thẻ dưới ảnh giữ nguyên. Chữ mỗi thẻ đúng bản khách — số 01–04, tên, một đoạn mô tả, “Learn more →”. Bullet spec cũ trong 4 thẻ đó đã bỏ.
- Màu nav/nút khóa `!important`. Hover nút hero không đổi cỡ: cả hai `font-size:16px` + `padding:14px 26px` + viền 2px. Cam chỉ sáng lên `#F58A4B`; ghost chỉ đổ nền `#17293F`. `PageFrame` bọc `<main>`: link menu class `dynex-site__navlink` (logo `dynex-site__logo`) để không ăn `main a { color: blue }`. Blue chỉ link nội dung.
- **EN | VI** trên mọi trang: nút `dynexSetLang`, `localStorage` key `dynex-lang`. Không thêm route `/vi/`. Bấm VI đổi mọi chữ đã gắn `data-vi`. `applyVietnamese` gắn `data-vi` lúc render cho nội dung từng trang (câu DYNEX dịch đủ; câu Hubs còn lại đi qua bảng cụm từ). Email, mã vật liệu, từ viết tắt và DYNE giữ nguyên. Sang trang khác vẫn giữ ngôn ngữ đã chọn.
- Logo file: `/images/brand/logo.svg`. Favicon tab là mark DYNEX trên nền navy (`/images/brand/favicon.svg`, PNG trong `/images/icons/`, `/favicon.ico`), không còn lục giác Hubs. `hydrateLazyAssets` bắt buộc. Inline clone JS bằng plain `<script>` — không `next/script` children (SyntaxError với `TRANSLATIONS`).
- QC: `pnpm typecheck` + `pnpm test`. Browser chỉ khi «nhìn UI» (`dynex-browser-qc`). Không login/checkout. PDF `/quality/sample-qc-report/` giữ nếu home còn link.

## Ngoài phạm vi

Không mang context `aldena-clone` / `kestrel-clone`. Không swap cả page sang HTML khách trừ khi user yêu cầu section đó.
