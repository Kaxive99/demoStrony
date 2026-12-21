/* ══ NAVBAR ══ */
var navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  function () {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true },
);

/* ══ HAMBURGER ══ */
var burger = document.getElementById("burger");
var navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    burger.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
      document.body.style.overflow = "";
    }
  });
}

/* ══ LICZNIK ══ */
var started = {};
function startCounter(el) {
  var key = el.getAttribute("data-target");
  if (started[key]) return;
  started[key] = true;
  var target = parseInt(key, 10);
  var t0 = performance.now();
  var dur = 3000;
  (function tick(now) {
    var p = Math.min((now - t0) / dur, 1);
    var ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  })(performance.now());
}

function checkCounters() {
  var els = document.querySelectorAll("[data-target]");
  var wh = window.innerHeight;
  for (var i = 0; i < els.length; i++) {
    if (els[i].getBoundingClientRect().top < wh) startCounter(els[i]);
  }
}
window.addEventListener("load", checkCounters);
window.addEventListener("scroll", checkCounters, { passive: true });
setTimeout(checkCounters, 150);

/* ══ FAQ ══ */
var faqs = document.querySelectorAll(".faq-pytanie");

faqs.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var item = this.parentElement;
    var answer = item.querySelector(".faq-odpowiedz");

    var all = document.querySelectorAll(".faq-item");

    all.forEach(function (el) {
      if (el !== item) {
        el.classList.remove("open");
        var a = el.querySelector(".faq-odpowiedz");
        a.style.maxHeight = null;
      }
    });

    if (item.classList.contains("open")) {
      item.classList.remove("open");
      answer.style.maxHeight = null;
    } else {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

/* ══ SMOOTH SCROLL ══ */
var anchors = document.querySelectorAll('a[href^="#"]');
for (var j = 0; j < anchors.length; j++) {
  anchors[j].addEventListener("click", function (e) {
    var href = this.getAttribute("href");
    if (href === "#") return;
    var t = document.querySelector(href);
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: "smooth" });
    }
  });
}

/* ══ FORMULARZ ══ */
var form = document.getElementById("kontaktForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var orig = btn.textContent;
    btn.textContent = "Wysyłanie...";
    btn.disabled = true;
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then(function (r) {
        if (r.ok) {
          btn.textContent = "Wysłano ✓";
          btn.style.background = "#22c55e";
          btn.style.color = "#fff";
          form.reset();
          setTimeout(function () {
            btn.textContent = orig;
            btn.style.background = "";
            btn.style.color = "";
            btn.disabled = false;
          }, 4000);
        } else throw new Error();
      })
      .catch(function () {
        btn.textContent = "Błąd — spróbuj ponownie";
        btn.style.background = "#ef4444";
        btn.style.color = "#fff";
        setTimeout(function () {
          btn.textContent = orig;
          btn.style.background = "";
          btn.style.color = "";
          btn.disabled = false;
        }, 3000);
      });
  });
}

/* ══ FLOATING CALL ══ */
var fb = document.querySelector(".floating-call");
var ks = document.getElementById("kontakt");
if (fb && ks) {
  window.addEventListener(
    "scroll",
    function () {
      var r = ks.getBoundingClientRect();
      var vis = r.top < window.innerHeight * 0.8 && r.bottom > 0;
      fb.style.opacity = vis ? "0" : "1";
      fb.style.pointerEvents = vis ? "none" : "auto";
    },
    { passive: true },
  );
}
