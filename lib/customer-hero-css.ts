import { theme } from "@/content/dynex";

/** Header + hero CSS matching the customer screenshot. Home only. */
export function customerHeroCss() {
  const t = theme;
  return `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&amp;family=Inter:wght@400;500;600;700&amp;display=swap" />
<style id="dynex-customer-hero">
#message-banner,.message-banner{display:none !important}
header.dynex-site{
  background:${t.bg} !important;
  border-bottom:1px solid ${t.line} !important;
  position:sticky;
  top:0;
  z-index:50;
  font-family:Inter,Arial,sans-serif;
  color:${t.navy};
}
.dynex-site__wrap{
  max-width:1240px;
  margin:0 auto;
  padding:16px 24px;
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:16px;
}
a.dynex-site__logo,
a.dynex-site__logo:visited,
a.dynex-site__logo span{
  display:flex;
  align-items:center;
  gap:2px;
  text-decoration:none !important;
  color:${t.navy} !important;
}
.dynex-site__logo span{
  display:inline;
  gap:0;
  font-family:Montserrat,Arial,sans-serif;
  font-weight:800;
  font-size:26px;
  letter-spacing:.06em;
}
.dynex-site__nav{display:flex;flex-wrap:wrap;gap:26px;font-size:15px;font-weight:600}
.dynex-site__nav a,
.dynex-site__nav a:visited,
.dynex-site__nav a:hover{
  color:${t.navy} !important;
  text-decoration:none !important;
  background:transparent !important;
  padding:4px 0;
  border:0;
  border-bottom:2px solid transparent;
  border-radius:0;
  font-size:15px;
  font-weight:600;
  line-height:1.2;
  box-shadow:none !important;
}
.dynex-site__nav a:hover{border-bottom-color:${t.orange} !important}
.dynex-site__right{display:flex;align-items:center;gap:16px}
.dynex-site__lang{font-size:14px;font-weight:600;color:${t.muted} !important}
.dynex-site__lang button{
  background:none;
  border:0;
  padding:2px 4px;
  font:inherit;
  font-weight:600;
  color:${t.muted} !important;
  cursor:pointer;
}
.dynex-site__lang button.on{color:${t.navy} !important;font-weight:800}
a.dynex-site__quote,
a.dynex-site__quote:visited,
a.dynex-site__quote:hover{
  display:inline-block;
  background:${t.orange} !important;
  color:${t.navy} !important;
  font-weight:700;
  font-size:15px;
  line-height:1.2;
  padding:13px 22px;
  border-radius:8px !important;
  border:0 !important;
  text-decoration:none !important;
  text-transform:none !important;
  box-shadow:none !important;
}
a.dynex-site__quote:hover{background:${t.orange2} !important;color:${t.navy} !important}
.dynex-site__burger{display:none;background:none;border:1px solid ${t.line};border-radius:8px;padding:8px 10px;cursor:pointer;font-size:20px;line-height:1}

.dynex-hero{background:${t.navy};color:${t.bg};font-family:Inter,Arial,sans-serif;line-height:1.5}
.dynex-hero__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
.dynex-hero__row{display:flex;flex-wrap:wrap;gap:56px;align-items:center;padding:88px 24px 72px}
.dynex-hero__txt{flex:1 1 520px;display:flex;flex-direction:column;gap:24px;min-width:0}
.dynex-hero__eyebrow{
  margin:0;
  font-size:14px;
  font-weight:700;
  letter-spacing:.16em;
  text-transform:uppercase;
  color:${t.orange2};
}
.dynex-hero h1{
  margin:0;
  font-family:Montserrat,Arial,sans-serif;
  font-weight:800;
  font-size:clamp(34px,5vw,54px);
  line-height:1.1;
  color:${t.bg};
}
.dynex-hero__sub{margin:0;font-size:19px;line-height:1.6;color:${t.onDark};max-width:560px}
.dynex-hero__btns{display:flex;flex-wrap:wrap;gap:14px;padding-top:8px}
a.dynex-hero__btn,
a.dynex-hero__btn:visited{
  display:inline-block;
  box-sizing:border-box;
  background:${t.orange} !important;
  color:${t.navy} !important;
  font-weight:700;
  font-size:16px;
  line-height:1.2;
  padding:14px 26px;
  border-radius:8px !important;
  text-decoration:none !important;
  border:2px solid ${t.orange} !important;
  text-transform:none !important;
  box-shadow:none !important;
  font-family:Inter,Arial,sans-serif;
}
a.dynex-hero__btn:hover{
  background:${t.orange2} !important;
  border-color:${t.orange2} !important;
  color:${t.navy} !important;
  font-size:16px;
  padding:14px 26px;
}
a.dynex-hero__btn.dynex-hero__btn--ghost,
a.dynex-hero__btn.dynex-hero__btn--ghost:visited,
a.dynex-hero__btn.dynex-hero__btn--ghost:hover{
  background:transparent !important;
  border:2px solid #5A6B82 !important;
  color:${t.bg} !important;
  font-size:16px;
  font-weight:600;
  padding:14px 26px;
}
a.dynex-hero__btn.dynex-hero__btn--ghost:hover{
  background:${t.navy2} !important;
  border-color:#5A6B82 !important;
  color:${t.bg} !important;
}
.dynex-hero__ph{
  flex:1 1 420px;
  height:400px;
  min-width:0;
  box-sizing:border-box;
  background:#F7F6F1;
  border-radius:16px;
  overflow:hidden;
}
.dynex-hero__ph img{
  width:100%;
  height:100%;
  object-fit:contain;
  display:block;
}
.dynex-hero__stats{border-top:1px solid ${t.ruleDark}}
.dynex-hero__stats-row{
  display:flex;
  flex-wrap:wrap;
  gap:24px;
  justify-content:space-between;
  padding-top:28px;
  padding-bottom:28px;
}
.dynex-hero__stats-row > div{flex:1 1 200px}
.dynex-hero__stats b{
  display:block;
  font-family:Montserrat,Arial,sans-serif;
  font-size:32px;
  font-weight:800;
  color:${t.orange2};
}
.dynex-hero__stats span{font-size:15px;color:${t.onDark}}
.dynex-cap__num{margin:0 0 4px;font-family:Montserrat,Arial,sans-serif;font-size:28px;font-weight:800;line-height:1;color:${t.rust}}
.content-cards--capabilities .card{background:#fff !important}
.content-cards--capabilities .card:hover{background:#fff !important}
.content-cards--capabilities .card img{object-position:center !important}
#products .content-cards--capabilities{display:flex !important;flex-direction:row;flex-wrap:nowrap;align-items:stretch;justify-content:center;gap:1rem}
#products .content-cards--capabilities .card{flex:1 1 0 !important;width:auto !important;max-width:none !important;min-width:0;min-height:0}
#products .content-cards--capabilities .card img{aspect-ratio:5/4 !important;width:100%;object-fit:cover !important;object-position:center !important}
#products .content-cards--capabilities .card .text{padding:1rem 1rem 1.15rem !important}
#products .content-cards--capabilities .card .title{font-size:15px !important;line-height:1.3 !important;margin-bottom:6px !important}
#products .content-cards--capabilities .card .body-text,
#products .content-cards--capabilities .card .body-text p{font-size:13px !important;line-height:1.45 !important;margin:0 !important}
#products .content-cards--capabilities .card a.u-text-strong{font-size:13px !important;margin-top:10px}
@media (max-width:768px){#products .content-cards--capabilities{flex-direction:column;flex-wrap:wrap}#products .content-cards--capabilities .card{flex:1 0 100% !important;max-width:25rem !important;margin:0 auto}}
.dynex-steps{background:${t.bg2};padding:88px 0;font-family:Inter,Arial,sans-serif;color:${t.navy}}
.dynex-steps__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
.dynex-eyebrow{margin:0 0 12px;font-size:14px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${t.rust} !important;text-align:left}
#manufacturing-capabilities .section__lead{
  margin:0 0 40px !important;
  max-width:760px !important;
  text-align:left !important;
}
#manufacturing-capabilities .section__lead .dynex-eyebrow,
#manufacturing-capabilities .section__lead p.dynex-eyebrow{
  margin:0 0 12px;
  color:${t.rust} !important;
}
.dynex-steps h2,
#manufacturing-capabilities .section__lead h2{
  margin:0 0 40px !important;
  max-width:760px;
  font-family:Montserrat,Arial,sans-serif !important;
  font-weight:800 !important;
  font-size:40px !important;
  line-height:1.15 !important;
  color:${t.navy} !important;
  text-align:left !important;
}
#manufacturing-capabilities .section__lead > p{text-align:left;max-width:760px}
.dynex-steps .content-cards--capabilities{flex-wrap:wrap}
.dynex-steps .content-cards--capabilities .card{min-height:0;max-width:none;flex:1 1 180px;align-items:stretch;justify-content:flex-start;background:#fff}
.dynex-steps .content-cards--capabilities .card:hover{background:#fff}
.dynex-steps .content-cards--capabilities .card .title{font-size:15px;line-height:1.3;margin-bottom:8px}
.dynex-steps .content-cards--capabilities .card .subtitle{font-size:13px;line-height:1.45;margin-bottom:0}
footer.dynex-foot{
  background:${t.navy} !important;
  color:${t.onDark} !important;
  font-family:Inter,Arial,sans-serif;
}
.dynex-foot__wrap{max-width:1240px;margin:0 auto;padding-left:24px;padding-right:24px}
.dynex-foot__row{display:flex;flex-wrap:wrap;gap:40px;justify-content:space-between;padding-top:56px;padding-bottom:32px}
.dynex-foot__col{flex:1 1 160px;display:flex;flex-direction:column;gap:10px;font-size:14px}
.dynex-foot__brand{flex-basis:220px;flex-grow:1.4}
.dynex-foot__col b{color:${t.bg};font-weight:700}
a.dynex-foot__link,
a.dynex-foot__link:visited{
  color:${t.onDark} !important;
  text-decoration:none !important;
  background:transparent !important;
  font-size:14px;
  font-weight:400;
}
a.dynex-foot__link:hover{color:#fff !important}
a.dynex-foot__logo,
a.dynex-foot__logo:visited,
a.dynex-foot__logo span{
  display:flex;
  align-items:center;
  gap:2px;
  color:${t.bg} !important;
  text-decoration:none !important;
}
.dynex-foot__logo span{
  display:inline;
  font-family:Montserrat,Arial,sans-serif;
  font-weight:800;
  font-size:22px;
  letter-spacing:.06em;
}
.dynex-foot__tag{margin:8px 0 0;color:${t.onDark};font-size:14px}
.dynex-foot__copy{border-top:1px solid ${t.ruleDark};font-size:13px;color:#8C9AAD;padding-top:20px;padding-bottom:32px}
@media(max-width:900px){
  .dynex-site__burger{display:block}
  .dynex-site__nav{display:none;width:100%;flex-direction:column;gap:6px}
  .dynex-site__nav.is-open{display:flex}
  .dynex-hero__row{padding:64px 24px 56px;gap:36px}
  .dynex-hero__ph{height:280px;flex-basis:100%}
  .dynex-steps{padding:64px 0}
  .dynex-steps h2,
  #manufacturing-capabilities .section__lead h2{font-size:32px !important}
}
</style>`;
}
