/* Policy Prism — page behaviour.
   Plain JavaScript, no dependencies. Kept small on purpose. */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     Mobile menu
     The nav links are hidden below 720px by CSS; this toggle opens them.
     --------------------------------------------------------------------- */
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");

  function closeMenu() {
    if (!links || !toggle) return;
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    /* Tapping a link closes the menu so the target section is visible. */
    links.addEventListener("click", function (event) {
      if (event.target.tagName === "A") closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    /* Coming back to a desktop width should not leave the menu state set. */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  /* ---------------------------------------------------------------------
     Newsletter form
     Visual interaction only — there is no server and no signup backend.
     The email field must be valid before the button responds.
     --------------------------------------------------------------------- */
  var form = document.getElementById("signup");
  var email = document.getElementById("email");

  if (form && email) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      /* Native validation bubble, same markup and message as a browser default. */
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var button = form.querySelector("button");
      button.textContent = "Thanks, you're in";
    });
  }
})();
