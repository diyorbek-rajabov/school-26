/**
 * 26-maktab — navigatsiya: mobil menyu, sticky header holati, "yuqoriga" tugmasi.
 * Scroll hodisasiga listener qo'yilmaydi — IntersectionObserver ishlatiladi.
 */
(() => {
  'use strict';

  const DESKTOP_QUERY = '(min-width: 1280px)'; // responsive.css'dagi menyu breakpoint'i bilan bir xil

  /** Mobil menyu (off-canvas). */
  const initMobileMenu = () => {
    const { $, $$, lockScroll } = window.School26.utils;
    const toggle = $('[data-nav-toggle]');
    const nav = $('[data-nav]');
    const backdrop = $('[data-nav-backdrop]');
    if (!toggle || !nav) return;

    const closeBtn = $('[data-nav-close]', nav);
    // Menyu ochiq paytda klaviatura fokusi sahifaning qolgan qismiga o'tmasligi uchun
    const outside = $$('body > :not(.topbar):not(.site-header):not(script):not(#lucide-sprite)');
    const desktop = window.matchMedia(DESKTOP_QUERY);
    let isOpen = false;

    const setOpen = (open, { restoreFocus = true } = {}) => {
      if (open === isOpen) return;
      isOpen = open;
      nav.classList.toggle('is-open', open);
      backdrop?.classList.toggle('is-visible', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
      outside.forEach((el) => { el.inert = open; });
      lockScroll(open);

      if (open) {
        (closeBtn || $('a', nav))?.focus();
      } else if (restoreFocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => setOpen(!isOpen));
    closeBtn?.addEventListener('click', () => setOpen(false));
    backdrop?.addEventListener('click', () => setOpen(false));

    // Havola bosilganda menyuni yopish (delegation)
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false, { restoreFocus: false });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen) setOpen(false);
    });

    // Desktop o'lchamiga o'tilganda menyu holatini tozalash (resize listener o'rniga)
    desktop.addEventListener('change', (event) => {
      if (event.matches) setOpen(false, { restoreFocus: false });
    });
  };

  /** Header soyasi/foni va "yuqoriga" tugmasi — sentinel elementlar orqali. */
  const initScrollState = () => {
    const { $ } = window.School26.utils;
    const header = $('.site-header');
    const topSentinel = $('[data-sentinel="top"]');
    const deepSentinel = $('[data-sentinel="deep"]');
    const backToTop = $('[data-back-to-top]');

    if (!('IntersectionObserver' in window)) {
      header?.classList.add('is-scrolled');
      backToTop?.classList.add('is-visible');
      return;
    }

    if (header && topSentinel) {
      // Hero bo'lsa header shaffof, aks holda 8px dan keyin soya paydo bo'ladi
      const heroOffset = document.body.classList.contains('has-hero') ? 140 : 8;
      new IntersectionObserver(
        ([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting),
        { rootMargin: `${heroOffset}px 0px 0px 0px` }
      ).observe(topSentinel);
    }

    if (backToTop && deepSentinel) {
      new IntersectionObserver(([entry]) => {
        // Sentinel ekrandan yuqoriga chiqib ketgan bo'lsa — tugmani ko'rsatish
        const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        backToTop.classList.toggle('is-visible', passed);
      }).observe(deepSentinel);

      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: window.School26.utils.prefersReducedMotion() ? 'auto' : 'smooth' });
        $('#main')?.focus({ preventScroll: true });
      });
    }
  };

  window.School26 = Object.assign(window.School26 || {}, {
    navigation: Object.freeze({ initMobileMenu, initScrollState }),
  });
})();
