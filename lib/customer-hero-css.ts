import { theme } from "@/content/dynex";

/** Header + hero CSS matching the customer screenshot. Home only. */
export function customerHeroCss() {
  const t = theme;
  return `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&amp;family=Inter:wght@400;500;600;700&amp;display=swap" />
<style id="dynex-customer-hero">
#message-banner,.message-banner{display:none !important}
html{scroll-padding-top:96px}
#about,#services,#products,#process,#quality,#contact,#motto,#s1,#s2,#s3,#s4{scroll-margin-top:96px}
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
/* Sticker card chrome — hard shadow; NOT home #services / #products */
.dynex-about__val,
ol.dynex-steps__list li,
.dynex-svc__body{
  background:#fff !important;
  border-radius:14px !important;
  border:0 !important;
  box-shadow:5px 5px 0 0 ${t.navy2} !important;
  overflow:visible !important;
  transition:transform .25s ease,box-shadow .25s ease;
}
.dynex-about__val:hover,
ol.dynex-steps__list li:hover,
.dynex-svc__body:hover{
  transform:translate(-2px,-2px);
  box-shadow:7px 7px 0 0 ${t.navy2} !important;
}
/* Motto values: sticker like process, hard shadow orange (not navy) */
.dynex-motto-band__val{
  background:#fff !important;
  border-radius:14px !important;
  border:0 !important;
  outline:0 !important;
  box-shadow:5px 5px 0 0 ${t.orange} !important;
  overflow:visible !important;
  transition:transform .25s ease,box-shadow .25s ease;
}
.dynex-motto-band__val:hover{
  border:0 !important;
  outline:0 !important;
  transform:translate(-2px,-2px);
  box-shadow:7px 7px 0 0 ${t.orange2} !important;
}
@media (prefers-reduced-motion:reduce){
  .dynex-about__val,ol.dynex-steps__list li,.dynex-svc__body,
  .dynex-about__val:hover,ol.dynex-steps__list li:hover,.dynex-svc__body:hover{
    transition:none;transform:none;box-shadow:5px 5px 0 0 ${t.navy2} !important;
  }
  .dynex-motto-band__val,.dynex-motto-band__val:hover{
    transition:none;transform:none;box-shadow:5px 5px 0 0 ${t.orange} !important;
  }
}
#services .content-cards--capabilities .card{
  box-shadow:none !important;
  border:0 !important;
  transform:none !important;
}
#services .content-cards--capabilities .card:hover{
  box-shadow:none !important;
  transform:none !important;
}
/* #services — keep studio images + sticker chrome */
#services .content-cards--capabilities{gap:24px !important;padding-bottom:8px}
#services .content-cards--capabilities .card .text{
  padding:24px 26px 28px !important;
  display:flex;
  flex-direction:column;
  gap:12px;
}
#services .content-cards--capabilities .card img{border-radius:14px 14px 0 0;display:block}
#services .content-cards--capabilities .card .title{
  font-size:20px !important;
  font-weight:700 !important;
  line-height:1.3 !important;
  color:${t.navy} !important;
  margin:0 !important;
}
#services .content-cards--capabilities .card .subtitle{
  font-size:15px !important;
  line-height:1.6 !important;
  color:${t.ink2} !important;
  margin:0 !important;
  flex-grow:1;
}
#services .content-cards--capabilities .card a.u-text-strong,
#services .content-cards--capabilities .card a.u-text-strong:visited{
  font-size:15px !important;
  font-weight:700 !important;
  color:${t.blue2} !important;
  text-decoration:none !important;
  margin-top:4px;
}
/* #products — soft tech cards (no hard sticker) */
#products .content-cards--capabilities{display:flex !important;flex-direction:row;flex-wrap:nowrap;align-items:stretch;justify-content:center;gap:18px;padding-bottom:8px}
#products .content-cards--capabilities .card{
  flex:1 1 0 !important;
  width:auto !important;
  max-width:none !important;
  min-width:0;
  min-height:0;
  background:#fff !important;
  border-radius:16px !important;
  overflow:hidden !important;
  border:1px solid ${t.line} !important;
  box-shadow:0 10px 28px rgba(14,27,44,.07) !important;
  transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;
  display:flex !important;
  flex-direction:column !important;
}
#products .content-cards--capabilities .card:hover{
  transform:translateY(-5px) !important;
  box-shadow:0 18px 36px rgba(14,27,44,.12) !important;
  border-color:#c4bfb2 !important;
}
#products .content-cards--capabilities .card img{
  aspect-ratio:4/3 !important;
  height:auto !important;
  width:100%;
  object-fit:cover !important;
  object-position:center !important;
  background:linear-gradient(180deg,#F7F6F1 0%,#E8E5DC 100%);
  border-radius:0 !important;
  display:block;
}
#products .content-cards--capabilities .card .text{
  padding:20px 18px 22px !important;
  display:flex;
  flex-direction:column;
  gap:10px;
  flex:1;
}
#products .content-cards--capabilities .card .title{
  font-family:Montserrat,Arial,sans-serif !important;
  font-size:18px !important;
  font-weight:800 !important;
  line-height:1.25 !important;
  letter-spacing:-.01em !important;
  margin:0 !important;
  color:${t.navy} !important;
}
#products .content-cards--capabilities .card .body-text,
#products .content-cards--capabilities .card .body-text p{
  font-size:14px !important;
  line-height:1.6 !important;
  margin:0 !important;
  color:${t.ink2} !important;
  flex-grow:1;
  min-height:4.2em;
}
#products .content-cards--capabilities .card a.u-text-strong,
#products .content-cards--capabilities .card a.u-text-strong:visited{
  font-size:14px !important;
  margin-top:auto;
  padding-top:4px;
  font-weight:700 !important;
  color:${t.blue2} !important;
  text-decoration:none !important;
}
#products .content-cards--capabilities .card a.u-text-strong:hover{color:${t.blue} !important}
@media (prefers-reduced-motion:reduce){
  #products .content-cards--capabilities .card,#products .content-cards--capabilities .card:hover{transition:none;transform:none !important}
}
@media (max-width:768px){#products .content-cards--capabilities{flex-direction:column;flex-wrap:wrap}#products .content-cards--capabilities .card{flex:1 0 100% !important;max-width:25rem !important;margin:0 auto}}
.dynex-steps{background:${t.bg2};padding:88px 0;font-family:Inter,Arial,sans-serif;color:${t.navy}}
.dynex-steps__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
ol.dynex-steps__list{
  list-style:none;
  margin:40px 0 0;
  padding:0 0 8px;
  display:flex;
  flex-wrap:wrap;
  gap:16px;
}
ol.dynex-steps__list li{
  flex:1 1 150px;
  min-width:0;
  padding:24px 20px;
  display:flex;
  flex-direction:column;
  gap:10px;
}
.dynex-steps__n{
  width:40px;
  height:40px;
  border-radius:50%;
  background:${t.navy};
  color:${t.bg};
  font-family:Montserrat,Arial,sans-serif;
  font-weight:800;
  font-size:17px;
  display:flex;
  align-items:center;
  justify-content:center;
  flex:none;
  margin:0;
  line-height:1;
}
ol.dynex-steps__list h3{
  margin:0;
  font-family:Inter,Arial,sans-serif;
  font-size:17px;
  font-weight:700;
  line-height:1.3;
  color:${t.navy};
}
ol.dynex-steps__list p{
  margin:0;
  font-size:14px;
  line-height:1.55;
  color:${t.ink2};
}
.dynex-eyebrow{margin:0 0 12px;font-size:14px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${t.rust} !important;text-align:left}
#services .section__lead,
#products .section__lead,
#about .section__lead{
  margin:0 0 40px !important;
  max-width:760px !important;
  text-align:left !important;
}
#services .section__lead .dynex-eyebrow,
#products .section__lead .dynex-eyebrow,
#about .section__lead .dynex-eyebrow,
#services .section__lead p.dynex-eyebrow,
#products .section__lead p.dynex-eyebrow,
#about .section__lead p.dynex-eyebrow{
  margin:0 0 12px;
  color:${t.rust} !important;
}
.dynex-steps h2,
#services .section__lead h2,
#products .section__lead h2,
#about .section__lead h2,
.dynex-quality__left > h2,
.dynex-contact-cta h2{
  margin:0 0 40px !important;
  max-width:760px;
  font-family:Montserrat,Arial,sans-serif !important;
  font-weight:800 !important;
  font-size:40px !important;
  line-height:1.15 !important;
  color:${t.navy} !important;
  text-align:left !important;
}
#services .section__lead > p,
#products .section__lead > p{text-align:left;max-width:760px}
.dynex-eyebrow--on-dark{color:${t.orange2} !important}
.dynex-eyebrow--on-orange{color:${t.blue2} !important}
.dynex-motto-band__a > .dynex-eyebrow,
.dynex-quality__left > .dynex-eyebrow{font-size:16px}
.dynex-quality{background:${t.navy};color:${t.bg};padding:88px 0;font-family:Inter,Arial,sans-serif}
.dynex-quality__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
.dynex-quality__row{display:flex;flex-wrap:wrap;gap:56px}
.dynex-quality__left{flex:1 1 480px;min-width:0;display:flex;flex-direction:column;gap:28px}
.dynex-quality__left > h2{color:${t.bg} !important;margin:0 !important}
.dynex-quality__reasons{display:flex;flex-direction:column}
.dynex-quality__reason{display:flex;gap:18px;padding:18px 0;border-top:1px solid #2A3E57}
.dynex-quality__reason svg{flex:none;margin-top:2px}
.dynex-quality__reason h3{margin:0;font-family:Montserrat,Arial,sans-serif;font-size:18px;font-weight:700;color:${t.bg}}
.dynex-quality__reason p{margin:6px 0 0;font-size:15px;line-height:1.6;color:${t.onDark}}
.dynex-quality__panel{flex:1 1 380px;min-width:0;background:${t.navy2};border-radius:16px;padding:36px;display:flex;flex-direction:column;gap:18px;align-self:flex-start}
.dynex-quality__panel h3{margin:0;font-family:Montserrat,Arial,sans-serif;font-size:24px;font-weight:800;line-height:1.3;color:${t.bg}}
.dynex-quality__panel > p{margin:0;font-size:15px;line-height:1.6;color:${t.onDark}}
.dynex-quality__ph{border-radius:10px;overflow:hidden;background:${t.navy};aspect-ratio:16/9}
.dynex-quality__ph img{display:block;width:100%;height:100%;object-fit:cover}
a.dynex-quality__btn,
a.dynex-quality__btn:visited{
  display:inline-block;
  align-self:flex-start;
  background:${t.orange} !important;
  color:${t.navy} !important;
  font-weight:700;
  font-size:15px;
  padding:13px 22px;
  border-radius:8px;
  text-decoration:none !important;
}
a.dynex-quality__btn:hover{background:${t.orange2} !important;color:${t.navy} !important}
.dynex-motto-band{background:${t.navy};color:${t.bg};padding:88px 0;font-family:Inter,Arial,sans-serif}
.dynex-motto-band__wrap{max-width:1240px;margin:0 auto;padding:0 24px;display:flex;flex-direction:column;gap:40px}
.dynex-motto-band__top{display:flex;flex-wrap:wrap;gap:28px 48px;align-items:flex-end;justify-content:space-between}
.dynex-motto-band__a{flex:1.2 1 380px;display:flex;flex-direction:column;gap:14px;min-width:0}
.dynex-motto-band__q{margin:0;font-family:Montserrat,Arial,sans-serif;font-size:clamp(28px,3.6vw,40px);font-weight:800;line-height:1.15;letter-spacing:-.02em;max-width:18ch;color:${t.bg}}
.dynex-motto-band__b{flex:1 1 320px;margin:0;max-width:420px;font-size:16px;line-height:1.65;color:${t.onDark}}
.dynex-motto-band__b b{font-weight:800;color:${t.orange}}
.dynex-motto-band__vals{display:flex;flex-wrap:nowrap;gap:14px;align-items:stretch;padding-bottom:12px;padding-right:8px}
.dynex-motto-band__val{flex:1 1 0;min-width:0;padding:22px 18px 24px}
.dynex-motto-band__val h3{margin:0;font-family:Montserrat,Arial,sans-serif;font-size:18px;font-weight:800;line-height:1.25;color:${t.navy}}
.dynex-motto-band__val p{margin:10px 0 0;font-size:13px;line-height:1.55;color:${t.ink2}}
@media (max-width:900px){
  .dynex-motto-band__vals{flex-wrap:wrap}
  .dynex-motto-band__val{flex:1 1 calc(50% - 14px);min-width:140px}
  .dynex-motto-band__q{max-width:none}
}
@media (max-width:560px){
  .dynex-motto-band{padding:56px 0}
  .dynex-motto-band__val{flex:1 1 100%}
}
.dynex-contact-cta{background:${t.bg};padding:72px 0 88px;font-family:Inter,Arial,sans-serif}
.dynex-contact-cta__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
.dynex-contact-cta__box{background:#fff;border-radius:16px;padding:48px;display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between;box-shadow:0 8px 28px rgba(14,27,44,.06)}
.dynex-contact-cta__box .dynex-eyebrow{width:100%;margin:0}
.dynex-contact-cta__box h2{margin:0 !important;flex:1 1 420px;max-width:none !important}
a.dynex-contact-cta__btn,
a.dynex-contact-cta__btn:visited{
  display:inline-block;
  background:${t.orange} !important;
  color:${t.navy} !important;
  font-weight:700;
  font-size:16px;
  padding:16px 28px;
  border-radius:8px;
  text-decoration:none !important;
}
a.dynex-contact-cta__btn:hover{background:${t.orange2} !important;color:${t.navy} !important}
.dynex-about{display:block;background:${t.bg};color:${t.navy};font-family:Inter,Arial,sans-serif}
.dynex-phero{background:${t.navy};color:${t.bg};padding:72px 0 64px}
.dynex-phero__wrap{max-width:1240px;margin:0 auto;padding:0 24px;display:flex;flex-direction:column;gap:18px}
.dynex-phero h1{margin:0;max-width:860px;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:clamp(32px,4.4vw,46px);line-height:1.15;color:${t.bg}}
.dynex-phero__sub{margin:0;max-width:680px;font-size:18px;line-height:1.6;color:${t.onDark}}
.dynex-about__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
.dynex-about__who,.dynex-about__values{padding:88px 0;background:${t.bg}}
.dynex-about__two{display:flex;flex-wrap:wrap;gap:56px;align-items:flex-start}
.dynex-about__prose,.dynex-about__namebox,.dynex-about__biz-head,.dynex-about__lines{flex:1 1 420px;min-width:0}
.dynex-about__prose h2,.dynex-about__values-head h2,.dynex-about__biz-head h2{margin:0 0 16px;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:40px;line-height:1.15;color:${t.navy};max-width:760px}
.dynex-about__prose p{margin:16px 0 0;font-size:17px;line-height:1.7;color:${t.ink2}}
.dynex-about__prose p b{color:${t.navy}}
.dynex-about__namebox{background:#fff;border-radius:16px;padding:36px;display:flex;flex-direction:column;gap:16px;box-shadow:0 1px 0 rgba(14,27,44,.04)}
.dynex-about__big{margin:0;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:clamp(24px,3vw,30px);line-height:1.2;color:${t.navy}}
.dynex-about__amis{color:${t.orange}}
.dynex-about__ex{color:${t.blue}}
.dynex-about__us{color:${t.navy}}
.dynex-about__namebox > p:last-child{margin:0;font-size:15px;line-height:1.65;color:${t.ink2}}
.dynex-about__biz{background:${t.navy};color:${t.bg};padding:88px 0}
.dynex-about__biz-head h2{color:${t.bg} !important;margin-top:12px}
.dynex-about__lines{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.dynex-about__lines li{padding:22px 0;border-top:1px solid #2A3E57;display:flex;gap:20px;align-items:flex-start}
.dynex-about__lines b{
  font-family:Montserrat,Arial,sans-serif;
  color:${t.orange2};
  font-size:22px;
  font-weight:800;
  line-height:1.2;
  flex:none;
  min-width:2.2ch;
  letter-spacing:.02em;
}
.dynex-about__lines h3{
  margin:0;
  font-family:Montserrat,Arial,sans-serif;
  font-size:20px;
  font-weight:800;
  line-height:1.3;
  color:${t.bg};
}
a.dynex-about__line-link,
a.dynex-about__line-link:visited{
  color:${t.bg} !important;
  text-decoration:none !important;
  background:transparent !important;
  transition:color .2s ease;
}
a.dynex-about__line-link:hover{color:${t.orange2} !important}
.dynex-about__lines p{margin:8px 0 0;font-size:15px;line-height:1.65;color:${t.onDark};max-width:42em}
.dynex-about__values-head{max-width:760px;margin:0 0 40px;display:flex;flex-direction:column;gap:12px}
.dynex-about__values-head h2{margin:0}
.dynex-about__vals{display:flex;flex-wrap:wrap;gap:16px;padding-bottom:8px}
.dynex-about__val{flex:1 1 200px;padding:24px 20px}
.dynex-about__val h3{margin:0;font-family:Montserrat,Arial,sans-serif;font-size:18px;font-weight:800;color:${t.navy}}
.dynex-about__val p{margin:8px 0 0;font-size:14px;line-height:1.55;color:${t.ink2}}
.dynex-about__cta{padding-top:0}
.dynex-services-page{display:block;background:${t.bg};color:${t.navy};font-family:Inter,Arial,sans-serif}
.dynex-svc{padding:88px 0;background:${t.bg}}
.dynex-svc--alt{background:${t.bg2}}
.dynex-svc__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
.dynex-svc__two{display:flex;flex-wrap:wrap;gap:48px;align-items:flex-start}
.dynex-svc__head,.dynex-svc__body{flex:1 1 420px;min-width:0}
.dynex-svc__head{display:flex;flex-direction:column;gap:14px}
.dynex-svc__num{margin:0;font-family:Montserrat,Arial,sans-serif;font-size:34px;font-weight:800;line-height:1;color:${t.rust}}
.dynex-svc__head h2{margin:0;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:clamp(26px,3vw,36px);line-height:1.2;color:${t.navy};max-width:440px}
.dynex-svc__lead{margin:0;font-size:18px;line-height:1.6;color:${t.ink2};max-width:440px}
.dynex-svc__body{padding:30px}
.dynex-svc__mini{margin:0 0 14px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${t.rust}}
.dynex-svc__checks{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.dynex-svc__checks li{display:flex;gap:12px;align-items:flex-start;font-size:16px;line-height:1.5;color:${t.navy}}
.dynex-svc__checks svg{flex:none;margin-top:2px}
.dynex-svc__recv{margin-top:22px;padding-top:18px;border-top:1px solid ${t.line};display:flex;flex-direction:column;gap:4px;font-size:14px;line-height:1.55;color:${t.ink2}}
.dynex-svc__recv b{color:${t.navy};font-size:13px;letter-spacing:.06em;text-transform:uppercase}
.dynex-services-page__cta{background:${t.navy};color:${t.bg};padding:88px 0}
.dynex-services-page__cta-wrap{max-width:1240px;margin:0 auto;padding:0 24px;display:flex;flex-direction:column;gap:20px;align-items:flex-start}
.dynex-services-page__cta h2{margin:0;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:clamp(28px,3.2vw,40px);line-height:1.15;color:${t.bg};max-width:760px}
.dynex-services-page__cta p{margin:0;font-size:18px;line-height:1.6;color:${t.onDark};max-width:640px}
.dynex-contact-page{display:block;background:${t.bg} !important;color:${t.navy} !important;font-family:Inter,Arial,sans-serif}
.dynex-contact-page__main{padding:88px 0}
.dynex-contact-page__wrap{max-width:1240px;margin:0 auto;padding:0 24px}
.dynex-contact-page__two{display:flex;flex-wrap:wrap;gap:56px;align-items:flex-start}
.dynex-contact-page__info,.dynex-rfq{flex:1 1 420px;min-width:0}
.dynex-contact-page__info{display:flex;flex-direction:column;gap:20px}
.dynex-contact-page__info h2{
  margin:0 !important;
  font-family:Montserrat,Arial,sans-serif !important;
  font-weight:800 !important;
  font-size:clamp(28px,3vw,40px) !important;
  line-height:1.15 !important;
  color:${t.navy} !important;
}
.dynex-contact-page__lead{margin:0;font-size:17px;line-height:1.6;color:${t.ink2} !important}
.dynex-contact-page__rows{display:flex;flex-direction:column;gap:12px;font-size:16px;line-height:1.55;padding-top:8px;color:${t.navy} !important}
.dynex-contact-page__rows p{margin:0;color:${t.navy} !important}
.dynex-contact-page__rows b{color:${t.navy} !important;font-weight:700}
.dynex-contact-page__rows span{color:${t.ink2} !important}
.dynex-contact-page__rows a,.dynex-contact-page__rows a:visited{color:${t.blue} !important;text-decoration:none !important}
.dynex-contact-page__rows a:hover{color:${t.blue2} !important}
.dynex-rfq{
  background:#fff !important;
  border-radius:16px;
  padding:36px;
  display:flex;
  flex-direction:column;
  gap:18px;
  box-shadow:0 8px 24px rgba(14,27,44,.06);
  border:1px solid ${t.line};
}
.dynex-rfq__hp{position:absolute;left:-9999px;height:0;overflow:hidden}
.dynex-rfq__row{display:flex;flex-wrap:wrap;gap:18px}
.dynex-rfq label{flex:1 1 220px;display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;color:${t.navy} !important}
.dynex-rfq label > span{color:${t.navy} !important;font-weight:600}
.dynex-rfq > label{flex:none}
.dynex-rfq input,.dynex-rfq select,.dynex-rfq textarea{
  font-family:Inter,Arial,sans-serif !important;
  border:1px solid #C9C5BA !important;
  border-radius:8px !important;
  font-size:15px !important;
  background:#fff !important;
  color:${t.navy} !important;
  width:100%;
  box-sizing:border-box;
  box-shadow:none !important;
  appearance:auto;
}
.dynex-rfq input::placeholder,.dynex-rfq textarea::placeholder{color:${t.muted} !important;opacity:1}
.dynex-rfq input[type=text],.dynex-rfq input[type=email],.dynex-rfq select{height:46px;padding:0 14px}
.dynex-rfq input[type=file]{padding:10px;border-style:dashed !important;font-size:14px;height:auto;color:${t.ink2} !important}
.dynex-rfq textarea{padding:12px 14px;resize:vertical;min-height:110px}
.dynex-rfq input:focus,.dynex-rfq select:focus,.dynex-rfq textarea:focus{outline:2px solid ${t.blue} !important;outline-offset:1px;border-color:${t.blue} !important}
.dynex-rfq__submit{
  align-self:stretch;
  display:inline-block;
  width:100%;
  height:52px;
  background:${t.navy} !important;
  color:${t.bg} !important;
  font-weight:700;
  font-size:16px;
  padding:0 26px;
  border:0 !important;
  border-radius:8px;
  cursor:pointer;
  font-family:Inter,Arial,sans-serif;
}
.dynex-rfq__submit:hover{background:${t.navy2} !important;color:${t.bg} !important}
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
  #services .section__lead h2,
  #products .section__lead h2,
  #about .section__lead h2,
  .dynex-quality__left > h2,
  .dynex-contact-cta h2{font-size:32px !important}
  .dynex-quality__row{gap:32px}
  .dynex-contact-cta__box{padding:32px 24px}
  .dynex-phero{padding:56px 0 48px}
  .dynex-about__who,.dynex-about__values,.dynex-about__biz{padding:64px 0}
  .dynex-about__prose h2,.dynex-about__values-head h2,.dynex-about__biz-head h2{font-size:32px !important}
  .dynex-about__two{gap:32px}
  .dynex-svc{padding:64px 0}
  .dynex-svc__two{gap:32px}
  .dynex-svc__head h2{font-size:28px}
  .dynex-contact-page__main{padding:64px 0}
  .dynex-contact-page__two{gap:32px}
  .dynex-rfq{padding:28px 24px}
  .dynex-services-page__cta{padding:64px 0}
}
</style>`;
}
