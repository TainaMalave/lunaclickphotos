// LunaClick Photos: small, dependency-free enhancements.
// Every page works without this file; it only adds behavior on top.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    // Close after following an in-page link (e.g. "Book a session" on the home page).
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  /* ---------- Home slideshow ---------- */
  document.querySelectorAll("[data-slideshow]").forEach(function (show) {
    var slides = Array.prototype.slice.call(show.querySelectorAll("[data-slide]"));
    var dots = Array.prototype.slice.call(show.querySelectorAll("[data-dot]"));
    var playBtn = show.querySelector("[data-toggle]");
    if (slides.length < 2) return;

    var interval = parseInt(show.getAttribute("data-interval"), 10) || 5000;
    var current = 0;
    var timer = null;
    var playing = !reduceMotion.matches; // start paused for reduced motion

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var active = i === current;
        slide.classList.toggle("is-active", active);
        if (active) slide.removeAttribute("aria-hidden");
        else slide.setAttribute("aria-hidden", "true");
        // Lazy slides must load before they fade in.
        if (active) slide.loading = "eager";
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });
    }

    function start() {
      stop();
      timer = window.setInterval(function () { goTo(current + 1); }, interval);
    }
    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }
    function render() {
      playBtn.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
      playBtn.classList.toggle("is-paused", !playing);
      if (playing) start(); else stop();
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goTo(parseInt(dot.getAttribute("data-dot"), 10));
        if (playing) start(); // restart the timer
      });
    });
    playBtn.addEventListener("click", function () {
      playing = !playing;
      render();
    });
    // Don't advance while the tab is hidden.
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else if (playing) start();
    });

    // Warm up the next slides so the first crossfade isn't blank.
    slides.slice(1).forEach(function (s) { s.loading = "eager"; });
    render();
  });

  /* ---------- Portfolio filter tabs ---------- */
  var filters = document.querySelector("[data-filters]");
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
  if (filters && sections.length) {
    var buttons = Array.prototype.slice.call(filters.querySelectorAll("[data-filter]"));
    var applyFilter = function (id) {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === id));
      });
      sections.forEach(function (s) {
        s.hidden = !(id === "all" || s.getAttribute("data-category") === id);
      });
    };
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-filter");
        applyFilter(id);
        if (window.history.replaceState) {
          window.history.replaceState(null, "", id === "all" ? window.location.pathname : "#" + id);
        }
      });
    });
    // Support links like /portfolio/#fastcat
    var hash = window.location.hash.slice(1);
    if (hash && buttons.some(function (b) { return b.getAttribute("data-filter") === hash; })) {
      applyFilter(hash);
    }
  }

  /* ---------- Portfolio lightbox ---------- */
  var dialog = document.querySelector("[data-lightbox-dialog]");
  if (dialog && typeof dialog.showModal === "function") {
    var lbImg = dialog.querySelector("[data-lb-img]");
    var lbCount = dialog.querySelector("[data-lb-count]");
    var lbCaption = dialog.querySelector("[data-lb-caption]");
    var items = [];
    var index = 0;

    var visibleLinks = function () {
      return Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]")).filter(function (a) {
        return !a.closest("[hidden]");
      });
    };
    var show = function (i) {
      index = (i + items.length) % items.length;
      var link = items[index];
      lbImg.src = link.getAttribute("href");
      lbImg.alt = link.getAttribute("data-alt") || "";
      lbCaption.textContent = link.getAttribute("data-alt") || "";
      lbCount.textContent = "Photo " + (index + 1) + " of " + items.length;
    };

    document.addEventListener("click", function (e) {
      var link = e.target.closest("[data-lightbox]");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      items = visibleLinks();
      show(items.indexOf(link));
      dialog.showModal();
      dialog.querySelector("[data-lb-close]").focus();
    });
    dialog.querySelector("[data-lb-close]").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector("[data-lb-prev]").addEventListener("click", function () { show(index - 1); });
    dialog.querySelector("[data-lb-next]").addEventListener("click", function () { show(index + 1); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    });
    // Click on the dark backdrop (not the photo or buttons) closes it.
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog || e.target.classList.contains("lightbox__stage")) dialog.close();
    });
    dialog.addEventListener("close", function () {
      lbImg.src = "data:,";
      // <dialog> returns focus to the opener in modern browsers; make sure of it.
      var opener = items[index];
      if (opener && document.activeElement !== opener) opener.focus();
    });
  }

  /* ---------- Inquiry form ---------- */
  var form = document.querySelector("[data-inquiry]");
  if (form) {
    var status = form.querySelector("[data-status]");
    var submit = form.querySelector("button[type=submit]");
    var endpoint = form.getAttribute("data-endpoint");
    var email = form.getAttribute("data-email");

    var messages = {
      name: { valueMissing: "Please enter your name." },
      email: {
        valueMissing: "Please enter your email address.",
        typeMismatch: "Please enter a valid email address, like name@example.com."
      },
      message: { valueMissing: "Please tell me a little about your dog and what you have in mind." }
    };

    var fieldError = function (input) {
      var m = messages[input.name] || {};
      if (input.validity.valueMissing || (input.required && !input.value.trim())) return m.valueMissing || "This field is required.";
      if (input.validity.typeMismatch) return m.typeMismatch || "Please check this field.";
      return "";
    };
    var showError = function (input, text) {
      var el = document.getElementById(input.id + "-err");
      if (!el) return;
      el.textContent = text;
      el.hidden = !text;
      if (text) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    };
    var required = Array.prototype.slice.call(form.querySelectorAll("[required]"));

    // Re-check a field once the person has been told about it.
    required.forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") showError(input, fieldError(input));
      });
      input.addEventListener("blur", function () {
        if (input.value) showError(input, fieldError(input));
      });
    });

    var showSuccess = function () {
      form.innerHTML =
        '<div class="form-success" tabindex="-1">' +
        '<h3 class="h3">Thanks! I’ll get back to you within a couple of days.</h3>' +
        '<p class="muted">Your inquiry is on its way to my inbox.</p></div>';
      form.querySelector(".form-success").focus();
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = "";

      var firstInvalid = null;
      required.forEach(function (input) {
        var err = fieldError(input);
        showError(input, err);
        if (err && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      // Honeypot filled in: a bot. Pretend it worked.
      var hp = form.querySelector(".hp input");
      if (hp && hp.value) { showSuccess(); return; }

      if (!endpoint) {
        status.innerHTML = 'The form isn’t connected yet. Please email me at <a href="mailto:' +
          email + '">' + email + "</a> and I’ll get right back to you.";
        return;
      }

      submit.disabled = true;
      submit.textContent = "Sending…";
      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          showSuccess();
        })
        .catch(function () {
          submit.disabled = false;
          submit.textContent = "Send inquiry";
          status.innerHTML = 'Sorry, something went wrong sending your message. Please try again, or email me at <a href="mailto:' +
            email + '">' + email + "</a>.";
        });
    });
  }
})();
