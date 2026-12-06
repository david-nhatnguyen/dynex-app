# hubs-clone · 克隆笔记

## 源信息
- 原站 URL: https://www.hubs.com/
- 源码仓库: 无公开仓库。页面是 Protolabs Network 的静态 HTML，托管在 Amazon S3 + CloudFront。
- 原作者: Protolabs Network（formerly Hubs）
- 许可证: 专有。仅本地学习/对照，未经许可不得公开重新部署。
- 致谢要求: 部署前须替换品牌、文案、摄影和 Lineto Circular 字体授权。

## 技术栈
- 静态 HTML（约 810KB，CSS 内联 + `scss/deferred.min.*.css` / `scss/optional.min.*.css`）
- 字体: Lineto Circular（book 400 / bold 500+700）、IBM Plex Mono、Material Icons、Material Icons Outlined
- 图片: Contentful `images.ctfassets.net`，已落到 `site/cdn/images.ctfassets.net/`
- 无 React / Next / WebGL

## 复刻前预判
- 复杂度等级: L3
- 推荐模式: 忠实复刻
- 可高保真的部分: 英文首页的结构、字号、字族、色值、导航、卡片、摄影
- 需要近似或替代的部分: Trustpilot iframe（脚本锁在 `www.hubs.com`，本地只保留占位高度）
- 不克隆的部分: 登录、报价、下单。`/manufacture/` 只有原站 3KB 壳，不是报价应用
- 主要风险: 品牌与字体是专有资产，不能当自己的站上线

## 跑起来
```bash
cd hubs-clone
pnpm install
pnpm dev
# http://localhost:3456/
```

## 改了什么（对照原版）
- 同源 HTML / CSS / JS / Lineto / IBM Plex / 图标原样镜像
- Contentful 图片（含 query 变体）下载到 `site/cdn/`，HTML 引用改成本地路径
- Material Icons 与 Material Icons Outlined 改为本地 woff2
- 删除 Optimizely、Google Tag Manager、Sentry
- 去掉 stylesheet `integrity`，避免本地字节和线上 SRI 不一致时浏览器拒载 CSS
- Trustpilot 两个 widget 保留 markup，并补上原站的 `min-height`（24px / 140px）。iframe 只在 `hubs.com` 域名下渲染

## 原站 vs 克隆站
| 模块 | 原站表现 | 克隆实现 | 差异 / 取舍 | 证据 |
|---|---|---|---|---|
| 首屏 | h1 y=192，Lineto Circular | 同一套 HTML/CSS/字体 | 标题纵坐标一致 | 1440 实测 heading y |
| 导航 | 黑底 header | 同源 header | 一致 | computed `rgb(0,0,0)` + Lineto Circular |
| 区块节奏 | 14 个标题的 y 完全一致 | 同一 DOM | 从 hero 到 “Join 100,000 businesses” 无错位 | 见下表 |
| 图片 | Contentful 真图 | 本地同一 URL 变体 | 已落地 | `site/cdn/images.ctfassets.net/` |
| Trustpilot | iframe 24px / 140px | 占位高度，无星星 iframe | 第三方锁域名 | footer 高度差来源 |
| 移动端 | 390 宽单列 | 同一响应式 CSS | 截图在 `RECON/screenshots/clone-390.png` | |

1440 宽下标题纵坐标（原站 = 克隆，单位 px）:

| 标题 | y |
|---|---|
| From prototype parts to production runs | 192 |
| Our manufacturing capabilities | 824 |
| Limitless manufacturing | 1679 |
| Meet our vetted network… | 2159 |
| Instant, online quotes | 2867 |
| Our ordering process | 3476 |
| Manufactured through Protolabs Network | 3831 |
| Centralized standards… | 4501 |
| CNC machined and 3D printed parts | 5157 |
| Specialist industries | 5918 |
| Parts in 1 day with Protolabs | 6662 |
| Full-scale production manufacturing | 7121 |
| The production process explained | 7612 |
| Join 100,000 businesses | 8012 |

## 复刻评分
- 源证据: 5/5（部署 HTML + 字体文件 + Contentful 原图）
- 结构保真: 5/5（14 个区块 y 坐标一致）
- 视觉保真: 4.5/5（Trustpilot 星星 iframe 不能在本地域名渲染）
- 动效/交互: 4/5（首页导航、懒加载图、hero toggle 脚本在；报价工具不在范围）
- 响应式: 4/5（1440 / 768 / 390 截图已出）
- 功能完整: 4/5（首页链接出去的能力页、行业、材料、知识库、博客和 de/fr/nl 已镜像；报价/账号应用不在范围）
- 内容替换: 1/5（按要求保持原内容，未换成自有品牌）
- 法务/部署风险: 1/5（专有站点，禁止公开再部署）
- 总评: 英文首页视觉忠实复刻。子页面用原站同一套 HTML/CSS，响应式断点沿用原站（390 宽无横向滚动，标题字号从 48px 收到 36px，导航收成汉堡按钮）。

## 子页面
- Next 路由 `app/[...slug]/page.tsx` 按请求读取 `site/<path>/index.html`，不在构建时预渲染全部页面。
- `trailingSlash: true`，所以 `/cnc-machining/` 与原站 href 一致。
- 每页有自己的 title、description、canonical、hreflang。
- 原站自己返回 404 的旧链接（一批 `/services/...`、`/about-us/...`）本地同样 404。
- 更深的城市落地页和文章互链没有继续无限爬。导航、能力、行业、材料、知识库、de/fr/nl 首页和已经点到的文章在本地。

## 替换地图（要换什么改哪）
- 文字 -> `site/index.html`
- 图片 -> `site/cdn/images.ctfassets.net/` 与 `site/images/`
- 配色 -> `site/index.html` 内联 CSS（链接蓝 `#0071E3`，header/footer `#000000`）
- 字体 -> `site/fonts/lineto/`、`site/fonts/ibm_plex_mono/`、`site/cdn/fonts.gstatic.com/`

## 验证
- [x] 本地 `http://127.0.0.1:8124/` 可打开
- [x] clone recon：console errors 0；字体加载 Lineto Circular / IBM Plex Mono / Material Icons
- [x] 截图：`RECON/screenshots/clone-1440.png`、`clone-768.png`、`clone-390.png`
- [x] 与原站标题纵坐标逐项一致
- 验证不了的点: Trustpilot 评论 iframe 拒绝非 hubs.com 域名；报价、登录、支付没有克隆

## 部署前须替换清单
- Protolabs / Hubs 名称、logo、客户摄影、案例
- Lineto Circular 商业字体文件
- Contentful 上的客户图片
