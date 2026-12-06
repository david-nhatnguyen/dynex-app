---
name: dynex-app
description: >-
  Locked UI/UX for the Dynex site (dynex-app). Use when editing this repo or when
  the user mentions Dynex, dynex.vn, or dynex-app. Do not apply Framer grain/CMS
  rules from kestrel-clone or aldena-clone.
---

# dynex-app

Đọc `CONTEXT.md` (root) trước khi sửa. File đó là quyết định đã chốt. Skill này là phần phải áp.

## Áp dụng

- Repo / brand: **Dynex** — `dynex-app`. GitHub: `david-nhatnguyen/dynex-app`.
- Stack: Next.js App Router. Preview: `pnpm dev` → port **3456**.
- Public routes only: `/`, `/about/`, `/services/`, `/services/sourcing-qa/`, `/services/logistics/`, `/services/product-design/`, `/services/oem-odm/`, `/contact/`, `/thank-you/`, `/partner-network/` (alias `/context/`→contact, `/thankyou/`→thank-you). `/partner-network/` giữ shell Hubs, không header home. Learn more trên home trỏ bốn path dịch vụ. Shell giữ HTML Hubs + ảnh; chỉ overlay màu và copy DYNEX.
- Core pages = Hubs shell + color overlay. **Header + banner + footer mọi trang** = `dynex-site` + `dynex-hero` + `dynex-foot` (CSS + `dynex-lang` trong `loadDocument`). Footer: logo + Trusted Connection, Services / Company / Contact, bản quyền. Bỏ newsletter, social, cờ. Link footer màu on-dark, không ăn content-link blue. Home hero giữ stats. Trang khác giữ H1, đoạn đầu và ảnh của trang, không stats. Ảnh phải = `/images/brand/dynex-hero-products.jpg` (isometric, không người). `EN | VI` đổi ngôn ngữ tại chỗ trên mọi trang (`data-vi` + `dynex-lang` + `localStorage`), không route mới. `applyVietnamese` gắn bản tiếng Việt cho nội dung trang, không chỉ header. Nav navy, CTA cam/chữ navy, ghost viền `#5A6B82` — `!important` để không bị link-blue Hubs. Hover hai nút hero giữ nguyên cỡ (16px / 14px 26px / viền 2px); chỉ đổi nền. Đổi từng section. Home capabilities: 4 thẻ dùng ảnh studio `dynex-service-*.jpg` (crop giữa); chữ đúng đoạn khách (01–04, mô tả, Learn more →). Bullet spec trong 4 thẻ đó không giữ. Carousel “On the ground in Southeast Asia”: `applyPlantGallery` đổi 6 slide (ảnh `dynex-plant-*.jpg`, chú thích xưởng Việt Nam, bảng fact). Không giữ nhà máy Trung Quốc / Hà Lan / Texas / Anh / Ấn Độ.
- Palette SoT: `content/dynex.ts` `theme` + `brandTriad`. Triad **Orange / Blue / Black** (black = navy). Header cream + nav navy; CTA cam/chữ navy; ghost viền `#5A6B82`. Blue chỉ content links. Không tô `u-anchor-overlay` — chữ trên ảnh và badge Trustpilot bị xóa ở `loadDocument` cho mọi trang; tên dưới ảnh giữ. Class `dynex-site__navlink` bắt buộc trên link menu vì `PageFrame` bọc `<main>`. Logo `/images/brand/logo.svg`. Favicon tab: `/images/brand/favicon.svg` (navy tile, mark cam/xanh), PNG cùng mark ở `/images/icons/`, `/favicon.ico`. `hydrateLazyAssets` bắt buộc.
- Reuse component có sẵn; giữ UI/UX consistent; không tự tạo component mới nếu đã có.
- Motion: skill `animate`. Reduced-motion bắt buộc.
- Coding lean: skill `dynex-next-coding` (planning + page pattern). SEO: `dynex-next-seo` + `seo-in-nextjs`. QC: `dynex-qc` (tsc + unit, không browser mặc định).
- Không thêm login / checkout trừ khi user yêu cầu. Giữ PDF route `/quality/sample-qc-report/` nếu home còn link — không coi là page marketing.

## Không áp

Rule Framer (grain, `framercms`, `new URL` base) và lệnh `record:*` của clone khác. Không dùng tên source `hubs-clone` nữa. Không swap page sang `site/dynex/` trừ khi user yêu cầu đổi content.
