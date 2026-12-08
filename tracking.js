(function () {
  "use strict";

  var site = window.ETIENNE_SITE || {};
  var ga4 = site.ga4Id || "";
  var pixel = site.metaPixelId || "";
  var hasGa = /^G-[A-Z0-9]+$/i.test(ga4);
  var hasPixel = /^\d{5,}$/.test(pixel);
  if (!hasGa && !hasPixel) return;

  var key = "etienne-consent";

  function loadGa() {
    if (!hasGa || window.__etienneGa) return;
    window.__etienneGa = true;
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga4);
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga4);
  }

  function loadPixel() {
    if (!hasPixel || window.__etiennePixel) return;
    window.__etiennePixel = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", pixel);
    window.fbq("track", "PageView");
  }

  function loadAll() {
    loadGa();
    loadPixel();
  }

  if (localStorage.getItem(key) === "accepted") {
    loadAll();
    return;
  }
  if (localStorage.getItem(key) === "declined") return;

  var bar = document.createElement("div");
  bar.className = "consent-bar";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "Cookie consent");
  bar.innerHTML =
    "<p>Analytics and ad measurement stay off until you accept. The lead form works either way.</p>" +
    '<div class="consent-bar__actions">' +
    '<button type="button" class="btn btn-primary" data-consent="accepted">Accept</button>' +
    '<button type="button" class="btn btn-ghost" data-consent="declined">Decline</button>' +
    "</div>";
  document.body.appendChild(bar);
  bar.addEventListener("click", function (event) {
    var choice = event.target.getAttribute("data-consent");
    if (!choice) return;
    localStorage.setItem(key, choice);
    bar.remove();
    if (choice === "accepted") loadAll();
  });
})();
