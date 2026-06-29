/**
 * VBCI App — SPA Router, Navigation, Animations & Core Utilities
 * Victory Bible Church International — Christ the Rock Sanctuary
 */
(function () {
  'use strict';

  // ---- Page Map: hash → section ID & title ----
  const PAGES = {
    'home':        { id: 'page-home',        title: 'Victory Bible Church International | VBCI Denver' },
    'about':       { id: 'page-about',       title: 'About Us | VBCI Denver' },
    'live-events': { id: 'page-live-events', title: 'Live & Events | VBCI Denver' },
    'give':        { id: 'page-give',        title: 'Give Online | VBCI Denver' },
    'prayer':      { id: 'page-prayer',      title: 'Prayer Requests | VBCI Denver' },
    'gallery':     { id: 'page-gallery',     title: 'Photo Gallery | VBCI Denver' },
    'give-thanks': { id: 'page-give-thanks', title: 'Thank You | VBCI Denver' },
  };



  // ---- Scroll Animations ----
  var _observer = null;
  function observeAnimations() {
    if (_observer) _observer.disconnect();
    _observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          _observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll:not(.visible)').forEach(function (el) {
      _observer.observe(el);
    });
  }

  // ---- Nav Scroll Effect ----
  function initNavScroll() {
    var nav = document.getElementById('main-nav');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // ---- Mobile Menu ----
  function closeMobileMenu() {
    var toggle = document.getElementById('nav-toggle');
    var navLinks = document.getElementById('nav-links');
    if (!toggle || !navLinks) return;
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function initMobileMenu() {
    var toggle = document.getElementById('nav-toggle');
    var navLinks = document.getElementById('nav-links');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.classList.toggle('modal-open');
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  // ---- Toast Notifications ----
  window.showToast = function (message, type) {
    type = type || 'success';
    var container = document.getElementById('toast-container');
    if (!container) return;
    var toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.innerHTML =
      '<span class="toast__dot toast__dot--' + type + '"></span>' +
      '<span class="toast__message">' + message + '</span>' +
      '<button class="toast__close" onclick="this.parentElement.remove()">&#x2715;</button>';
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.4s ease-out';
      setTimeout(function () { toast.remove(); }, 400);
    }, 5000);
  };

  // ---- Square Payment Return Detection ----
  function checkPaymentReturn() {
    var params = new URLSearchParams(window.location.search);
    var payment = params.get('payment');
    if (!payment) return;

    history.replaceState(null, '', window.location.pathname);

    if (payment === 'success') {
      window.location.href = 'give-thanks.html';
    } else if (payment === 'cancelled') {
      window.showToast('Your payment was not completed. You can try again below.', 'warning');
    }
  }

  // ---- Public API ----
  window.VBCIApp = {};

  // ---- Initialize ----
  document.addEventListener('DOMContentLoaded', function () {
    observeAnimations();
    initNavScroll();
    initMobileMenu();
    checkPaymentReturn();
  });

})();
