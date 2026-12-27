(function () {
  var STORAGE_KEY = "mingshang_site_lang";

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = params.get("lang");
      if (urlLang === "en" || urlLang === "zh") {
        return urlLang;
      }
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh") {
        return saved;
      }
    } catch (e) {
      // Ignore storage errors in restricted contexts
    }
    return "zh";
  }

  function applyLang(lang) {
    var html = document.documentElement;
    html.classList.remove("lang-zh", "lang-en");
    html.classList.add(lang === "en" ? "lang-en" : "lang-zh");
    html.setAttribute("lang", lang === "en" ? "en" : "zh-CN");

    var body = document.body;
    if (body) {
      var nextTitle = lang === "en" ? body.getAttribute("data-title-en") : body.getAttribute("data-title-zh");
      if (nextTitle) {
        document.title = nextTitle;
      }
    }

    var buttons = document.querySelectorAll("[data-set-lang]");
    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage errors
    }
  }

  // Apply before paint if possible
  var currentLang = getInitialLang();
  document.documentElement.classList.add(currentLang === "en" ? "lang-en" : "lang-zh");

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(currentLang);

    // Language switch click handlers
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-set-lang");
        if (lang === "en" || lang === "zh") {
          currentLang = lang;
          applyLang(lang);
        }
      });
    });

    // Mobile menu toggle
    var menuToggle = document.querySelector("[data-menu-toggle]");
    var siteNav = document.querySelector("[data-site-nav]");
    if (menuToggle && siteNav) {
      menuToggle.addEventListener("click", function () {
        var isOpen = siteNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    // Category filter tabs on home page
    var filterTabs = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll("[data-category]");
    if (filterTabs.length && cards.length) {
      filterTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          var target = tab.getAttribute("data-filter");
          filterTabs.forEach(function (t) {
            t.classList.toggle("active", t === tab);
          });
          cards.forEach(function (card) {
            var cat = card.getAttribute("data-category");
            var show = target === "all" || cat === target;
            card.classList.toggle("is-hidden", !show);
          });
        });
      });
    }

    // Copy coupon code buttons
    document.querySelectorAll("[data-copy-text]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy-text");
        var feedback = btn.parentElement && btn.parentElement.querySelector(".coupon-feedback");
        function showCopied() {
          if (!feedback) return;
          feedback.textContent = currentLang === "en" ? "Copied: " + text : "已复制：" + text;
          window.setTimeout(function () {
            feedback.textContent = "";
          }, 2600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(showCopied).catch(showCopied);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand("copy");
          } catch (e) {}
          document.body.removeChild(ta);
          showCopied();
        }
      });
    });

    // Reading progress bar on article pages
    var progressBar = document.querySelector(".reading-progress");
    if (progressBar) {
      window.addEventListener(
        "scroll",
        function () {
          var docHeight = document.documentElement.scrollHeight - window.innerHeight;
          var pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
          progressBar.style.width = pct.toFixed(1) + "%";
        },
        { passive: true }
      );
    }
  });
})();
