/**
 * Stable home-anchor navigation (Products → #products).
 * Cross-page: stash id + hard navigate to `/` (no hash) so browser/Next never
 * fight a mid-load hash jump; then one smooth land after layout/fonts.
 *
 * Note: inline body is passed through PageFrame `safeInline` (`<` → `\u003c`).
 * Never use `<` in this script source or the IIFE fails to parse.
 */
export function dynexHashScrollScript() {
  return `(function(){
  var IDS={about:1,services:1,products:1,process:1,quality:1,contact:1,motto:1,s1:1,s2:1,s3:1,s4:1};
  var KEY="dynex-scroll-to";
  var HEADER=96;
  var landing=false;
  try{if("scrollRestoration" in history) history.scrollRestoration="manual";}catch(e){}
  function reduceMotion(){
    try{return window.matchMedia("(prefers-reduced-motion:reduce)").matches;}catch(e){return false;}
  }
  function onHome(){
    var p=(location.pathname||"/").replace(/\\/+$/,"")||"/";
    return p==="/";
  }
  function hashId(){return (location.hash||"").replace(/^#/,"");}
  function targetY(el){
    var y=el.getBoundingClientRect().top+window.pageYOffset-HEADER;
    return y>0?y:0;
  }
  function go(id,smooth){
    var el=document.getElementById(id);
    if(!el) return false;
    var top=targetY(el);
    window.scrollTo({top:top,behavior:smooth&&!reduceMotion()?"smooth":"auto"});
    return true;
  }
  function setHash(id){
    try{history.replaceState(null,"","#"+id);}catch(e){location.hash="#"+id;}
  }
  function takeStash(){
    try{
      var id=sessionStorage.getItem(KEY);
      if(id){sessionStorage.removeItem(KEY);return id;}
    }catch(e){}
    return "";
  }
  function ready(fn){
    var run=function(){requestAnimationFrame(function(){requestAnimationFrame(fn);});};
    if(document.fonts&&document.fonts.ready){
      var done=false;
      var once=function(){if(done)return;done=true;run();};
      document.fonts.ready.then(once).catch(once);
      setTimeout(once,800);
    }else run();
  }
  /** One primary land + optional single correction after smooth settles. */
  function land(id,smooth){
    if(!IDS[id]||landing) return;
    landing=true;
    go(id,smooth);
    setHash(id);
    setTimeout(function(){
      var el=document.getElementById(id);
      if(el){
        var want=targetY(el);
        if(Math.abs(window.pageYOffset-want)>32) go(id,false);
      }
      landing=false;
    },smooth?750:140);
  }
  document.addEventListener("click",function(e){
    if(e.defaultPrevented) return;
    if(e.button!==0) return;
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;
    if(!a) return;
    var href=a.getAttribute("href")||"";
    var m=href.match(/^\\/#([\\w-]+)$/)||href.match(/^#([\\w-]+)$/);
    if(!m||!IDS[m[1]]) return;
    var id=m[1];
    e.preventDefault();
    e.stopPropagation();
    if(onHome()){
      try{history.pushState(null,"","#"+id);}catch(err){location.hash="#"+id;}
      land(id,true);
      return;
    }
    try{sessionStorage.setItem(KEY,id);}catch(err){}
    window.location.assign("/");
  },true);
  window.addEventListener("hashchange",function(){
    var id=hashId();
    if(IDS[id]&&onHome()) land(id,true);
  });
  function boot(){
    if(!onHome()) return;
    var id=takeStash()||hashId();
    if(!IDS[id]) return;
    if(location.hash){
      try{history.replaceState(null,"",location.pathname+(location.search||""));}catch(e){}
      window.scrollTo(0,0);
    }
    ready(function(){land(id,true);});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot);
  else boot();
})();`;
}
