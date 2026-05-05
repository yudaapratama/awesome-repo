// Landing Page — main entry point
// JavaScript interactivity: mobile menu, scroll effects, smooth scroll, scroll reveals

document.addEventListener('DOMContentLoaded', function () {

  // ─── 1. Mobile Menu Toggle ───────────────────────────────────────────
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuToggle.textContent = isHidden ? '☰' : '✕';
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        menuToggle.textContent = '☰';
      });
    });
  }

  // ─── 2. Smooth Scroll for Anchor Links ──────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Close mobile menu if open
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
          menuToggle.textContent = '☰';
        }
      }
    });
  });

  // ─── 3. Scroll Reveal via Intersection Observer ─────────────────────
  const revealCards = document.querySelectorAll('.reveal');

  if (revealCards.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealCards.forEach(function (card) {
      observer.observe(card);
    });
  } else {
    // Fallback: make all visible immediately if observer not supported
    revealCards.forEach(function (card) {
      card.classList.add('visible');
    });
  }

  console.log('Landing Page ready 🚀');
});
