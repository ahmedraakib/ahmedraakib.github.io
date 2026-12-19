// Ahmed Rakib — Portfolio
// Small, dependency-free interactions:
//  - dynamic copyright year
//  - mobile navigation toggle
//  - scroll-reveal for sections
//  - contact form handed off to the visitor's email app via mailto

(function () {
  "use strict";

  // Dynamic copyright year
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close the menu when a nav link is tapped
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Scroll reveal: fade sections in as they enter the viewport
  var revealTargets = document.querySelectorAll(
    ".section-header, .about-grid, .timeline-item, .edu-card, .skill-card, .project-card, .interest-grid li, .contact-grid"
  );
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // Contact form: compose a mailto link and open the visitor's email app
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var subject = document.getElementById("cf-subject").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var body = "Hi Ahmed Rakib,\n\n" + message + "\n\n— " + name + " (" + email + ")";
      var mailto =
        "mailto:s.ahmedraakib@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      window.location.href = mailto;
    });
  }

  // ---- 3D showcase: hero tilt + parallax, card tilt, colourway switch ----
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (finePointer && !reducedMotion) {
    var stage = document.querySelector(".hero");
    var photo = document.querySelector(".hero-photo");
    var heroName = document.querySelector(".hero-name");
    if (stage && photo) {
      stage.addEventListener("mousemove", function (e) {
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        photo.style.setProperty("--ry", (x * 22).toFixed(2) + "deg");
        photo.style.setProperty("--rx", (-y * 16).toFixed(2) + "deg");
        if (heroName) {
          // Move each line, not the h1: transforming the h1 would trap the
          // RAKIB. line behind the photo and lose the layered look.
          heroName.querySelectorAll(".hero-name-line").forEach(function (line) {
            line.style.transform = "translate(" + (-x * 26).toFixed(1) + "px," + (-y * 14).toFixed(1) + "px)";
          });
        }
      });
      stage.addEventListener("mouseleave", function () {
        photo.style.setProperty("--ry", "0deg");
        photo.style.setProperty("--rx", "0deg");
        if (heroName) heroName.querySelectorAll(".hero-name-line").forEach(function (line) { line.style.transform = ""; });
      });
    }
    document.querySelectorAll(".edu-card, .skill-card, .project-card").forEach(function (card) {
      card.classList.add("tilt");
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateX(" + (-y * 7).toFixed(2) + "deg) rotateY(" + (x * 9).toFixed(2) + "deg) translateY(-3px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }
  // Colourway switch: recolour the whole site accent, like switching the shoe
  try {
    var savedAccent = localStorage.getItem("accent");
    if (savedAccent) {
      document.documentElement.style.setProperty("--accent", savedAccent);
      document.querySelectorAll(".theme-dot").forEach(function (d) {
        d.classList.toggle("active", d.getAttribute("data-accent") === savedAccent);
      });
    }
  } catch (e) {}
  document.querySelectorAll(".theme-dot").forEach(function (dot) {
    dot.addEventListener("click", function () {
      document.documentElement.style.setProperty("--accent", dot.getAttribute("data-accent"));
      try { localStorage.setItem("accent", dot.getAttribute("data-accent")); } catch (e) {}
      document.querySelectorAll(".theme-dot").forEach(function (d) { d.classList.remove("active"); });
      dot.classList.add("active");
    });
  });

  // Scroll progress bar
  var progress = document.getElementById("scroll-progress");
  if (progress) {
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
  // Cursor glow (desktop only)
  var glow = document.getElementById("cursor-glow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", function (e) {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    }, { passive: true });
  }

  // Project filters
  var filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll(".project-card").forEach(function (card) {
        card.style.display = (f === "all" || card.getAttribute("data-status") === f) ? "" : "none";
      });
    });
  });
  // Contact form validation + spam honeypot
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      var status = document.getElementById("form-status");
      var hp = document.getElementById("cf-website");
      if (hp && hp.value) { e.preventDefault(); return; }
      var email = document.getElementById("cf-email").value.trim();
      var msg = document.getElementById("cf-message").value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || msg.length < 10) {
        e.preventDefault();
        status.textContent = "Please enter a valid email and a message of at least 10 characters.";
        status.className = "form-status err";
        return;
      }
      e.preventDefault();
      status.textContent = "Sending...";
      status.className = "form-status";
      fetch(form.action, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: document.getElementById("cf-name").value, email: email,
          subject: document.getElementById("cf-subject").value, message: msg }) })
        .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
        .then(function () { status.textContent = "Message sent successfully. I will reply soon."; status.className = "form-status ok"; form.reset(); })
        .catch(function () { status.textContent = "Could not send right now. Please email s.ahmedraakib@gmail.com directly."; status.className = "form-status err"; });
    });
  }

  // Pull-cord colour switcher: every pull cycles the theme colour
  var cord = document.getElementById("pull-cord");
  if (cord) {
    var accents = ["#f5b921", "#17b8c4", "#f43f8e", "#22c55e", "#a8c8e8"];
    cord.addEventListener("click", function () {
      var current = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().toLowerCase();
      var idx = accents.indexOf(current);
      if (idx === accents.length - 1 && !document.body.classList.contains("lamp-off")) {
        document.body.classList.add("lamp-off");
        cord.classList.add("pulled", "swing");
        setTimeout(function () { cord.classList.remove("pulled"); }, 200);
        setTimeout(function () { cord.classList.remove("swing"); }, 950);
        return;
      }
      document.body.classList.remove("lamp-off");
      var next = accents[(idx + 1) % accents.length];
      document.documentElement.style.setProperty("--accent", next);
      try { localStorage.setItem("accent", next); } catch (e) {}
      document.querySelectorAll(".theme-dot").forEach(function (d) {
        d.classList.toggle("active", d.getAttribute("data-accent") === next);
      });
      cord.classList.add("pulled", "swing");
      setTimeout(function () { cord.classList.remove("pulled"); }, 200);
      setTimeout(function () { cord.classList.remove("swing"); }, 950);
    });
  }
})();
