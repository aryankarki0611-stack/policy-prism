// === Mobile Navigation Toggle ===
(function () {
  'use strict';

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (!navToggle || !navLinks) return;

  function openMenu() {
    navLinks.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    navLinks.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    if (navLinks.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  navToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    toggleMenu();
  });

  // Close menu when a nav link is clicked
  var links = navLinks.querySelectorAll('a');
  for (var i = 0; i &lt; links.length; i++) {
    links[i].addEventListener('click', function () {
      closeMenu();
    });
  }

  // Close menu when clicking outside
  document.addEventListener('click', function (e) {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      closeMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) {
      closeMenu();
      navToggle.focus();
    }
  });
})();

// === Smooth Scrolling for Anchor Links ===
(function () {
  'use strict';

  var anchors = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i &lt; anchors.length; i++) {
    anchors[i].addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Update URL without jumping
        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  }
})();

// === Newsletter Form ===
(function () {
  'use strict';

  var form = document.getElementById('newsletterForm');
  var message = document.getElementById('newsletterMessage');

  if (!form || !message) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    message.textContent = 'Newsletter signup is not connected to a mailing service yet.';
  });
})();
