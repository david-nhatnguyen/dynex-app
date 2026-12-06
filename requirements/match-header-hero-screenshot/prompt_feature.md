# Match header + hero to customer screenshot — requirement

## Enhanced prompt

Ảnh khách (header + hero) là spec. Home hiện chưa giống vì còn navbar Hubs và cột phải là ảnh QC. Đổi **đúng phần trong ảnh**:

### Header (cream `#F6F5F1`)

- Logo wordmark `DYNE` + mark X (blue `#2F80C8` + orange `#F26B1D`), navy type
- Nav một hàng: About · Services · Products · How We Work · Quality · Contact (navy, 15px/600)
- `EN | VI` — EN đậm navy, VI muted
- CTA `Get a Quote` nền orange, chữ navy, radius 8px → `/contact/`

### Hero (navy `#0E1B2C`)

- Eyebrow uppercase orange2: `SOURCING · QUALITY · LOGISTICS · DESIGN`
- H1 Montserrat 800 cream, cỡ lớn
- Sub `#BFCBDA`
- `Request a Quote` (orange) + `Explore Services` (ghost border `#5A6B82`)
- Cột phải: **khung nét đứt** navy2, radius 16px, caption căn giữa  
  `[Photo: DYNEX QC inspector checking products at a partner factory]`  
  Không gắn ảnh generate.

Ẩn message-banner Hubs trên home để header sát mép như ảnh. Section dưới hero giữ nguyên.

## Scope

### In

1. Thay `<header class="h3d-navbar">` trên home bằng header khách (runtime).
2. Hero media = placeholder dashed, bỏ `<img>` QC.
3. CSS scoped trong `dynex-customer-hero`.
4. Unit: home có `dynex-site` + caption placeholder, không `h3d-navbar` / `cnc-hero` / hero jpg. About giữ navbar Hubs.
5. CONTEXT/skill. typecheck + test.

### Out

- Đổi services/products/footer.
- VI toggle thật (chưa có copy VI trên shell).
- Browser.

## Acceptance

- [x] Header home = logo + 6 link + EN|VI + Get a Quote.
- [x] Hero phải = dashed caption, không ảnh.
- [x] About vẫn Hubs header.
- [x] typecheck + test xanh.
