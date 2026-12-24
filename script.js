/* ==========================================================================
   Mena Samir — portfolio scripts
   Plain JavaScript, no libraries. The page is fully readable without it:
   every section is in the HTML, so nothing here is needed to read the site.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------- mobile navigation ---------------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("primary-nav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  function openNav() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1023) closeNav();
    });
  }

  /* ---------------- project filters ---------------- */
  var grid = document.getElementById("projects-grid");
  var filterBar = document.getElementById("project-filters");

  if (grid && filterBar) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".project-card"));
    var tags = [];

    cards.forEach(function (card) {
      var raw = (card.getAttribute("data-tags") || "").trim();
      if (!raw) return;
      raw.split(",").forEach(function (tag) {
        var clean = tag.trim();
        if (clean && tags.indexOf(clean) === -1) tags.push(clean);
      });
    });

    function makeButton(label, value) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "filter-btn";
      button.textContent = label;
      button.setAttribute("data-filter", value);
      button.setAttribute("aria-pressed", value === "all" ? "true" : "false");
      return button;
    }

    function apply(value) {
      cards.forEach(function (card) {
        var raw = (card.getAttribute("data-tags") || "").trim();
        var match = value === "all" || raw.split(",").map(function (t) {
          return t.trim();
        }).indexOf(value) !== -1;
        card.hidden = !match;
      });
    }

    filterBar.appendChild(makeButton("All", "all"));
    tags.forEach(function (tag) {
      filterBar.appendChild(makeButton(tag, tag));
    });

    filterBar.addEventListener("click", function (event) {
      var button = event.target.closest(".filter-btn");
      if (!button) return;
      Array.prototype.forEach.call(filterBar.children, function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
      apply(button.getAttribute("data-filter"));
    });
  }

  /* ---------------- contact form ---------------- */
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");

  // Replace the address below once you have a real email and the form will
  // open the visitor's mail app with the message pre-filled.
  var CONTACT_EMAIL = "";

  if (form && note) {
    function say(text, isError) {
      note.textContent = text;
      note.classList.add("is-visible");
      note.classList.toggle("is-error", Boolean(isError));
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        say("Please fill in your name, email and message.", true);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        say("That email address doesn't look right.", true);
        return;
      }
      if (!CONTACT_EMAIL) {
        say(
          "This form isn't connected yet — the email address is still a placeholder. " +
            "Use the GitHub link instead, or add your email to index.html and script.js.",
          true
        );
        return;
      }

      var subject = encodeURIComponent("Portfolio message from " + name);
      var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
      window.location.href =
        "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
      say("Opening your email app…", false);
    });
  }

  /* ---------------- footer year ---------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
