(function () {
  window.siteReady = true;

  var d = document
    // h = d.querySelector(".header"),
    // // mb = d.querySelector(".menu_button"),
    // // menu = d.querySelector(".menu"),
    // last = 0;

  // /* Header */
  // function onScroll() {
  //   var y = window.scrollY;

  //   h.classList.toggle("top", y < 30);
  //   h.classList.toggle(
  //     "hide",
  //     y > last && y > 260 && !d.body.classList.contains("lock"),
  //   );

  //   last = y;
  // }
  // window.addEventListener("scroll", onScroll, { passive: true });
  // onScroll();

  // /* Overlay menu */
  // var closeTimer;

  // function setMenu(o) {
  //   mb.setAttribute("aria-expanded", o);
  //   var label = mb.querySelector(".mt") || mb.querySelector("span");

  //   if (label) label.textContent = o ? "Zavrieť" : "Menu";

  //   if (o) {
  //     window.clearTimeout(closeTimer);
  //     menu.hidden = false;

  //     window.requestAnimationFrame(function () {
  //       menu.classList.add("is-open");
  //     });

  //     d.body.classList.add("lock");
  //     var firstLink = menu.querySelector("a");
  //     if (firstLink) firstLink.focus();
  //   } else {
  //     menu.classList.remove("is-open");
  //     d.body.classList.remove("lock");

  //     closeTimer = window.setTimeout(function () {
  //       menu.hidden = true;
  //     }, 400);
  //   }
  // }

  // if (mb && menu) {
  //   mb.addEventListener("click", function () {
  //     setMenu(mb.getAttribute("aria-expanded") !== "true");
  //   });

  //   d.addEventListener("keydown", function (e) {
  //     if (e.key === "Escape" && mb.getAttribute("aria-expanded") === "true") {
  //       setMenu(false);
  //       mb.focus();
  //     }
  //   });

  //   menu.addEventListener("click", function (e) {
  //     if (e.target.closest("a")) setMenu(false);
  //   });

  //   var mc = menu.querySelector(".menu_close");
  //   if (mc) {
  //     mc.addEventListener("click", function () {
  //       setMenu(false);
  //       mb.focus();
  //     });
  //   }
  // }

  /* Interactive map */
  var L_CSS =
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
    L_JS =
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
    loading = null,
    callbacks = [];

  function leaflet(cb) {
    if (window.L) return cb();
    callbacks.push(cb);

    if (!loading) {
      loading = true;
      var c = d.createElement("link");
      c.rel = "stylesheet";
      c.href = L_CSS;
      d.head.appendChild(c);

      var s = d.createElement("script");
      s.src = L_JS;
      s.onload = function () {
        var queued = callbacks.splice(0);
        queued.forEach(function (f) {
          f();
        });
      };
      d.head.appendChild(s);
    }
  }

  function initMap(det) {
    var el = det.querySelector(".map");
    if (!el) return;

    if (el.dataset.ready) {
      el._m &&
        setTimeout(function () {
          el._m.invalidateSize();
        }, 50);
      return;
    }

    el.dataset.ready = 1;

    leaflet(function () {
      var la = +el.dataset.lat,
        ln = +el.dataset.lng,
        m = L.map(el, { scrollWheelZoom: false }).setView([la, ln], 16);
      el._m = m;

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap",
      }).addTo(m);

      // L.marker([la, ln]).addTo(m).bindPopup(el.dataset.label).openPopup();

      m.on("focus", function () {
        m.scrollWheelZoom.enable();
      });

      m.on("blur", function () {
        m.scrollWheelZoom.disable();
      });

      setTimeout(function () {
        m.invalidateSize();
      }, 50);
    });
  }
  d.querySelectorAll("details.address").forEach(function (det) {
    det.addEventListener("toggle", function () {
      if (det.open) initMap(det);
    });

    if (det.open) initMap(det);
  });

  /* Scroll */
  var rv = d.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (x) {
          if (x.isIntersecting) {
            x.target.classList.add("in");
            io.unobserve(x.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    rv.forEach(function (n) {
      io.observe(n);
    });
  } else
    rv.forEach(function (n) {
      n.classList.add("in");
    });
})();
