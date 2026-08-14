/**
 * main.js
 * Minimal, progressively-enhanced JavaScript.
 * The site is fully usable with JS disabled: nav links work as anchor jumps
 * are not required, and the contact form still submits/validates via
 * standard HTML5 `required`/`type` attributes server-side (or mailto)
 * as a no-JS fallback.
 */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     1. Mobile navigation toggle
     - Button controls a single collapsible list via aria-expanded
     - No focus traps needed: it's a simple in-flow disclosure, not a modal
  --------------------------------------------------------------------- */
  var navToggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("primary-nav-list");

  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      var isOpen = navList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu when a nav link is activated (better UX on mobile)
    navList.addEventListener("click", function (event) {
      if (event.target.tagName === "A" && window.innerWidth < 960) {
        navList.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------------------------------------------------------------
     2. Accessible contact form validation
     - Mirrors native HTML5 validation so we can show inline, associated
       error messages (aria-describedby) instead of only a browser bubble
     - Does not replace native `required`/`type` — those remain as a
       no-JS / assistive-tech fallback
  --------------------------------------------------------------------- */
  var form = document.getElementById("contact-form");

  if (form) {
    var statusBox = document.getElementById("form-status");

    var validators = {
      name: function (value) {
        return value.trim().length > 0
          ? ""
          : "Please enter your full name.";
      },
      email: function (value) {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value.trim().length === 0) return "Please enter your email address.";
        if (!pattern.test(value.trim())) return "Please enter a valid email address, e.g. name@example.com.";
        return "";
      },
      subject: function (value) {
        return value.trim().length > 0
          ? ""
          : "Please enter a subject for your message.";
      },
      message: function (value) {
        return value.trim().length >= 10
          ? ""
          : "Your message should be at least 10 characters long.";
      }
    };

    function showError(fieldName, message) {
      var field = form.elements[fieldName];
      var wrapper = field.closest(".form-field");
      var errorEl = document.getElementById(fieldName + "-error");

      if (message) {
        wrapper.classList.add("has-error");
        errorEl.textContent = message;
        field.setAttribute("aria-invalid", "true");
      } else {
        wrapper.classList.remove("has-error");
        errorEl.textContent = "";
        field.setAttribute("aria-invalid", "false");
      }
    }

    function validateField(fieldName) {
      var field = form.elements[fieldName];
      var message = validators[fieldName](field.value);
      showError(fieldName, message);
      return message === "";
    }

    // Validate on blur for immediate, non-intrusive feedback
    Object.keys(validators).forEach(function (fieldName) {
      var field = form.elements[fieldName];
      if (field) {
        field.addEventListener("blur", function () {
          validateField(fieldName);
        });
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var isFormValid = Object.keys(validators)
        .map(validateField)
        .every(Boolean);

      statusBox.classList.remove("form-status--success", "form-status--error");

      if (!isFormValid) {
        statusBox.textContent = "There was a problem with your submission. Please review the highlighted fields.";
        statusBox.classList.add("form-status--error", "is-visible");
        statusBox.setAttribute("role", "alert");

        // Move focus to the first invalid field for keyboard/AT users
        var firstInvalid = form.querySelector(".has-error input, .has-error textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // In production this would submit to a server endpoint (fetch/XHR).
      // Simulated success state for this static demo:
      statusBox.textContent = "Thank you! Your message has been sent successfully. I'll reply within 2 business days.";
      statusBox.classList.add("form-status--success", "is-visible");
      statusBox.setAttribute("role", "status");
      form.reset();
    });
  }
})();
