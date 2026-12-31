// TEAMWORK PROJECT — Frontend script
// Minimal, dependency-free JavaScript for the shared workspace website.

(function () {
  "use strict";

  // Highlight the active navigation link based on scroll position.
  function updateActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length) return;

    const scrollY = window.pageYOffset;
    let currentId = null;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollY >= top - 120 && scrollY < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      const isActive = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("active", isActive);
    });
  }

  // Smooth reveal animation for status cards when they enter the viewport.
  function initReveal() {
    const cards = document.querySelectorAll(".status-card, .about-card");
    if (!cards.length || !("IntersectionObserver" in window)) {
      cards.forEach(function (card) {
        card.style.opacity = "1";
        card.style.transform = "none";
      });
      return;
    }

    cards.forEach(function (card) {
      card.style.opacity = "0";
      card.style.transform = "translateY(12px)";
      card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach(function (card) {
      observer.observe(card);
    });
  }

  function init() {
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
