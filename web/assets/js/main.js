/* DYNEX site — small vanilla JS. No libraries. */
(function () {
  "use strict";

  var doc = document;

  /* ---------- Mobile menu (hamburger) ---------- */
  function initMenu() {
    var burger = doc.getElementById("navbar__hamburger");
    var menu = doc.getElementById("navbar__menu");
    var bar = doc.getElementById("h3d-navbar");
    if (!burger || !menu) return;
    burger.addEventListener("click", function (e) {
      e.preventDefault();
      var open = !menu.classList.contains("is-active");
      menu.classList.toggle("is-active", open);
      burger.classList.toggle("is-active", open);
      if (bar) bar.classList.toggle("is-active", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      doc.documentElement.style.overflow = open ? "hidden" : "";
    });
    burger.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); burger.click(); }
    });
    menu.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (a && menu.classList.contains("is-active") && !a.hasAttribute("data-set-lang")) {
        burger.click();
      }
    });
  }


  /* ---------- EN / VI ---------- */
  var LANG_KEY = "dynex-lang";
  function initLanguage() {
    var nodes = doc.querySelectorAll("[data-vi]");
    var alts = doc.querySelectorAll("[data-vi-alt]");
    var root = doc.documentElement;
    Array.prototype.forEach.call(nodes, function (el) { el.setAttribute("data-en", el.innerHTML); });
    Array.prototype.forEach.call(alts, function (el) { el.setAttribute("data-en-alt", el.getAttribute("alt") || ""); });
    root.setAttribute("data-title-en", doc.title);

    function setLang(lang, save) {
      var v = lang === "vi";
      Array.prototype.forEach.call(nodes, function (el) {
        el.innerHTML = el.getAttribute(v ? "data-vi" : "data-en");
      });
      Array.prototype.forEach.call(alts, function (el) {
        el.setAttribute("alt", el.getAttribute(v ? "data-vi-alt" : "data-en-alt"));
      });
      doc.title = root.getAttribute(v ? "data-title-vi" : "data-title-en") || doc.title;
      root.setAttribute("lang", v ? "vi" : "en");
      Array.prototype.forEach.call(doc.querySelectorAll("[data-lang-current]"), function (el) {
        el.textContent = v ? "VI" : "EN";
      });
      Array.prototype.forEach.call(doc.querySelectorAll("[data-lang-flag]"), function (el) {
        el.hidden = el.getAttribute("data-lang-flag") !== lang;
      });
      Array.prototype.forEach.call(doc.querySelectorAll("[data-set-lang]"), function (el) {
        if (el.getAttribute("data-set-lang") === lang) el.setAttribute("aria-current", "true");
        else el.removeAttribute("aria-current");
      });
      if (save) {
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      }
    }

    doc.addEventListener("click", function (e) {
      var a = e.target.closest("[data-set-lang]");
      if (!a) return;
      e.preventDefault();
      setLang(a.getAttribute("data-set-lang"), true);
      var menu = a.closest("[data-lang-menu]");
      if (menu) menu.classList.remove("is-clicked");
      var detail = a.closest(".detail__item");
      if (detail) detail.classList.remove("detail__item--show");
    });

    var start = "en";
    var q = /[?&]lang=(vi|en)\b/.exec(location.search);
    try {
      if (q) start = q[1];
      else if (localStorage.getItem(LANG_KEY)) start = localStorage.getItem(LANG_KEY);
      else if ((navigator.language || "").toLowerCase().indexOf("vi") === 0) start = "vi";
    } catch (e) {}
    if (start !== "en") setLang(start, false);
  }

  /* ---------- Language switcher dropdown (template behaviour) ---------- */
  function initLanguageDropdown() {
    var items = doc.getElementsByClassName("language-switcher");
    Array.prototype.forEach.call(items, function (el) {
      el.addEventListener("click", function (e) {
        el.classList.toggle("language-switcher--is-open");
        e.stopPropagation();
      });
    });
    doc.addEventListener("click", function () {
      Array.prototype.forEach.call(items, function (el) {
        el.classList.remove("language-switcher--is-open");
      });
    });
  }

  /* ---------- Click-open dropdowns + mobile detail panels (template behaviour) ---------- */
  function initDropdowns() {
    var menu = doc.getElementById("navbar__menu");
    doc.addEventListener("click", function (e) {
      var toggle = e.target.closest("[data-toggle-navbar-item]");
      if (toggle) {
        e.preventDefault();
        var item = doc.querySelector('[data-item-id="' + toggle.getAttribute("data-toggle-navbar-item") + '"]');
        if (item) {
          item.classList.add("detail__item--show");
          if (menu) menu.classList.add("no-overflow");
        }
        return;
      }
      var close = e.target.closest(".detail__item .close");
      if (close) {
        close.closest(".detail__item").classList.remove("detail__item--show");
        if (menu) menu.classList.remove("no-overflow");
        return;
      }
      var clickable = e.target.closest(".message-banner__flags.is-clickable");
      Array.prototype.forEach.call(doc.querySelectorAll(".message-banner__flags.is-clickable.is-clicked"), function (el) {
        if (el !== clickable) el.classList.remove("is-clicked");
      });
      if (clickable && !e.target.closest("[data-set-lang]")) clickable.classList.toggle("is-clicked");
    });
  }

  /* ---------- Card gallery slider (same frame model as the template) ---------- */
  function Gallery(el) {
    var self = this;
    this.el = el;
    this.items = Array.prototype.slice.call(el.children).filter(function (c) {
      return c.classList.contains("content-cards-gallery__slide");
    });
    if (!this.items.length) return;
    this.current = 0;
    el.style.overflow = "hidden";
    el.style.direction = "ltr";
    this.build();
    this.slide(false);
    el.classList.remove("loading");
    setTimeout(function () {
      self.goTo(self.items.length / 2);
    }, 100);
    var controls = el.parentNode.querySelector(".content-cards-gallery__controls");
    if (controls) {
      var prev = controls.querySelector(".prev");
      var next = controls.querySelector(".next");
      if (prev) prev.addEventListener("click", function () { self.goTo(self.current - 1); });
      if (next) next.addEventListener("click", function () { self.goTo(self.current + 1); });
    }
    var t;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(function () { self.build(); self.slide(false); }, 100);
    });
  }
  Gallery.prototype.build = function () {
    var n = this.items.length;
    this.width = this.el.offsetWidth;
    var frame = doc.createElement("div");
    frame.style.width = this.width * n + "px";
    frame.style.transition = "all 200ms ease-out";
    this.items.forEach(function (item) {
      var wrap = doc.createElement("div");
      wrap.style.cssFloat = "left";
      wrap.style.width = 100 / n + "%";
      wrap.appendChild(item);
      frame.appendChild(wrap);
    });
    this.el.innerHTML = "";
    this.el.appendChild(frame);
    this.frame = frame;
  };
  Gallery.prototype.slide = function (animate) {
    var frame = this.frame;
    var x = -this.current * this.width;
    frame.style.transition = animate === false ? "all 0ms ease-out" : "all 200ms ease-out";
    frame.style.transform = "translate3d(" + x + "px, 0, 0)";
  };
  Gallery.prototype.goTo = function (i) {
    var n = this.items.length;
    if (n <= 1) return;
    i = Math.max(0, Math.min(n - 1, Math.floor(i)));
    if (i === n - 1 && window.innerWidth > 1024) i = n - 2;
    this.current = i;
    this.slide(true);
  };

  function initGalleries() {
    Array.prototype.forEach.call(doc.querySelectorAll("[data-gallery]"), function (el) {
      new Gallery(el);
    });
    doc.addEventListener("click", function (e) {
      var title = e.target.closest(".content-cards-gallery__slide .title");
      if (title) title.closest(".content-cards-gallery__slide").classList.toggle("open");
    });
  }

  /* ---------- Hero tabs (Prototyping / Production) ---------- */
  function initHeroToggle() {
    var a = doc.getElementById("prototype-view");
    var b = doc.getElementById("production-view");
    var pa = doc.getElementById("prototype-panel");
    var pb = doc.getElementById("production-panel");
    if (!a || !b || !pa || !pb) return;
    function show(first) {
      pa.classList.toggle("hidden", !first);
      pb.classList.toggle("hidden", first);
      a.classList.toggle("selected", first);
      b.classList.toggle("selected", !first);
    }
    a.addEventListener("click", function () { show(true); });
    b.addEventListener("click", function () { show(false); });
  }

  /* ---------- Template colours <-> DYNEX colours (Orange / Blue / Black) ----------
     The <head> script applies the saved choice before first paint; this keeps the
     switches in sync and flips the theme on click. ?theme=brand|template also works. */
  var THEME_KEY = "dynex-theme";
  function initTheme() {
    var root = doc.documentElement;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function sync() {
      var on = root.getAttribute("data-theme") === "brand";
      Array.prototype.forEach.call(doc.querySelectorAll("[data-theme-toggle]"), function (el) {
        el.setAttribute("aria-checked", on ? "true" : "false");
      });
    }
    doc.addEventListener("click", function (e) {
      var b = e.target.closest("[data-theme-toggle]");
      if (!b) return;
      e.preventDefault();
      var on = root.getAttribute("data-theme") !== "brand";
      if (!reduce) {
        root.classList.add("dynex-theme-anim");
        setTimeout(function () { root.classList.remove("dynex-theme-anim"); }, 400);
      }
      if (on) root.setAttribute("data-theme", "brand");
      else root.removeAttribute("data-theme");
      try { localStorage.setItem(THEME_KEY, on ? "brand" : "template"); } catch (err) {}
      sync();
    });
    sync();
  }

  /* ---------- Back to top ----------
     Shows after one screen of scrolling; smooth scroll unless reduced motion is on,
     then moves focus to the header logo so keyboard users start from the top. */
  function initToTop() {
    var btn = doc.querySelector("[data-to-top]");
    if (!btn) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ticking = false;
    function update() {
      ticking = false;
      var show = (window.pageYOffset || doc.documentElement.scrollTop) > Math.max(400, window.innerHeight * 0.8);
      btn.classList.toggle("is-visible", show);
      btn.setAttribute("tabindex", show ? "0" : "-1");
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      var home = doc.querySelector('.h3d-navbar a[aria-label="DYNEX home"]');
      if (home) home.focus({ preventScroll: true });
    });
    update();
  }

  /* ---------- Product photo slideshow ----------
     Moves to the next photo every data-interval ms (crossfade in CSS). Pauses while the
     pointer or keyboard focus is on it and while the tab is hidden. Arrows, dots and swipe change the photo. Starts paused under reduced motion. */
  function initSlideshows() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Array.prototype.forEach.call(doc.querySelectorAll("[data-slideshow]"), function (el) {
      var slides = el.querySelectorAll(".dynex-slideshow__slide");
      var dots = el.querySelectorAll("[data-slide-to]");
      var pauseBtn = el.querySelector("[data-slide-pause]");
      var n = slides.length;
      if (n < 2) return;
      var delay = parseInt(el.getAttribute("data-interval"), 10) || 4000;
      var current = 0, timer = null, hovering = false, userPaused = reduce;

      function show(i) {
        current = (i + n) % n;
        for (var k = 0; k < n; k++) {
          var on = k === current;
          slides[k].classList.toggle("is-active", on);
          if (on) slides[k].removeAttribute("aria-hidden");
          else slides[k].setAttribute("aria-hidden", "true");
          if (dots[k]) {
            dots[k].classList.toggle("is-active", on);
            if (on) dots[k].setAttribute("aria-current", "true");
            else dots[k].removeAttribute("aria-current");
          }
        }
      }
      function stop() { clearTimeout(timer); timer = null; }
      function schedule() {
        stop();
        if (userPaused || hovering || doc.hidden) return;
        timer = setTimeout(function () { show(current + 1); schedule(); }, delay);
      }
      function go(i) { show(i); schedule(); }
      function syncPause() {
        if (!pauseBtn) return;
        pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
        var icon = pauseBtn.querySelector(".material-icons");
        if (icon) icon.setAttribute("data-icon", userPaused ? "play_arrow" : "pause");
      }

      var prev = el.querySelector("[data-slide-prev]");
      var next = el.querySelector("[data-slide-next]");
      if (prev) prev.addEventListener("click", function () { go(current - 1); });
      if (next) next.addEventListener("click", function () { go(current + 1); });
      Array.prototype.forEach.call(dots, function (d) {
        d.addEventListener("click", function () { go(parseInt(d.getAttribute("data-slide-to"), 10)); });
      });
      if (pauseBtn) pauseBtn.addEventListener("click", function () {
        userPaused = !userPaused; syncPause(); schedule();
      });
      el.addEventListener("mouseenter", function () { hovering = true; stop(); });
      el.addEventListener("mouseleave", function () { hovering = false; schedule(); });
      el.addEventListener("focusin", function () { hovering = true; stop(); });
      el.addEventListener("focusout", function (e) {
        if (!el.contains(e.relatedTarget)) { hovering = false; schedule(); }
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
      });
      var x0 = null;
      el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      el.addEventListener("touchend", function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        x0 = null;
        if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
      }, { passive: true });
      doc.addEventListener("visibilitychange", schedule);

      syncPause();
      schedule();
    });
  }

  function ready(fn) {
    if (doc.readyState !== "loading") fn();
    else doc.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    initLanguage();
    initTheme();
    initMenu();
    initDropdowns();
    initLanguageDropdown();
    initGalleries();
    initHeroToggle();
    initSlideshows();
    initToTop();
  });
})();
