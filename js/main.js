(function () {
  'use strict';

  /* ---------- Lightbox (safe on pages without #lightboxModal) ---------- */
  var modal    = document.getElementById('lightboxModal');
  var modalImg = document.getElementById('lightboxImg');
  var modalCap = document.getElementById('lightboxCaption');
  var hideTimer = null;

  if (modal && modalImg && modalCap) {
    window.openLightbox = function (src, caption, origin) {
      clearTimeout(hideTimer);
      modalImg.src = src;
      modalCap.textContent = caption || '';
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';

      if (origin && origin.getBoundingClientRect && modalImg.offsetWidth > 0) {
        var r  = origin.getBoundingClientRect();
        var ox = r.left + r.width  / 2 - modalImg.offsetLeft;
        var oy = r.top  + r.height / 2 - modalImg.offsetTop;
        modalImg.style.transformOrigin = ox + 'px ' + oy + 'px';
      } else {
        modalImg.style.transformOrigin = '50% 50%';
      }
      void modal.offsetWidth;
      modal.classList.add('is-open');
    };

    window.closeLightbox = function () {
      modal.classList.remove('is-open');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () {
        if (!modal.classList.contains('is-open')) {
          modal.style.display = 'none';
          document.body.style.overflow = '';
        }
      }, 280);
    };

    modal.addEventListener('click', function (e) {
      if (e.target === modal) window.closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        window.closeLightbox();
      }
    });
  }

  /* ---------- Mobile Drawer ---------- */
  var menuBtn    = document.getElementById('menu-btn');
  var closeBtn   = document.getElementById('close-menu-btn');
  var drawer     = document.getElementById('mobile-drawer');
  var overlay    = document.getElementById('drawer-overlay');
  var drawerLinks = document.querySelectorAll('.drawer-link');

  if (drawer && overlay && menuBtn) {
    window.toggleMenu = function (show) {
      if (show) {
        drawer.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      } else {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    };

    menuBtn.addEventListener('click', function () { window.toggleMenu(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { window.toggleMenu(false); });
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () { window.toggleMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        window.toggleMenu(false);
      }
    });
  }

  /* ---------- Scroll reveal (new redesign selectors) ---------- */
  try {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var selectors = [
      'main section h2',
      'main section h1',
      '.gd-card',
      '#portfolio .grid > div',
      '.slogan-text'
    ];

    var items = [];
    var seen = new Set();

    selectors.forEach(function (sel) {
      var list = document.querySelectorAll(sel);
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (seen.has(el)) continue;
        seen.add(el);
        items.push({ el: el, delay: (i % 3) * 70 });
      }
    });

    if (!items.length) return;

    document.documentElement.classList.add('js-reveal');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add('in');
        setTimeout(function () {
          el.classList.remove('reveal', 'in');
          el.style.transitionDelay = '';
        }, 900);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (it) {
      it.el.classList.add('reveal');
      it.el.style.transitionDelay = it.delay + 'ms';
      io.observe(it.el);
    });
  } catch (err) {
    document.documentElement.classList.remove('js-reveal');
  }
})();
