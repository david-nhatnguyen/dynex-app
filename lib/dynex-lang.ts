/** Customer in-page language toggle. Same key as `not_commit/customer-style/.../js/main.js`. */
export const DYNEX_LANG_KEY = "dynex-lang";

function attr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export function viAttr(vi: string) {
  return ` data-vi="${attr(vi)}"`;
}

export function dynexLangScript() {
  return `(function(){
  var KEY=${JSON.stringify(DYNEX_LANG_KEY)};
  function setLang(lang){
    if(lang!=="vi"&&lang!=="en") lang="en";
    document.querySelectorAll("[data-vi]").forEach(function(el){
      if(!el.hasAttribute("data-en")) el.setAttribute("data-en", el.innerHTML);
      el.innerHTML=el.getAttribute(lang==="vi"?"data-vi":"data-en")||"";
    });
    document.documentElement.lang=lang;
    document.querySelectorAll(".dynex-site__lang button").forEach(function(b){
      b.classList.toggle("on", b.getAttribute("data-set")===lang);
    });
    try{localStorage.setItem(KEY, lang);}catch(e){}
  }
  window.dynexSetLang=setLang;
  var start="en";
  try{
    var q=/[?&]lang=(vi|en)/.exec(location.search);
    var saved=localStorage.getItem(KEY);
    if(q) start=q[1];
    else if(saved==="vi"||saved==="en") start=saved;
  }catch(e){}
  if(start==="vi") setLang("vi");
})();`;
}
