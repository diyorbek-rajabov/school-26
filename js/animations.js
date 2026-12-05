/**
 * 26-maktab — scroll animatsiyalari va statistika hisoblagichlari.
 * Animatsiyalar CSS transition orqali; JS faqat klass qo'shadi.
 * Har bir element bir marta kuzatiladi, so'ng unobserve qilinadi.
 */
(() => {
  'use strict';

  const COUNTER_DURATION = 1600; // ms

  /** [data-reveal] elementlarini ko'rinish maydoniga kirganda paydo qiladi. */
  const initReveal = (root = document) => {
    const { $$, prefersReducedMotion } = window.School26.utils;
    const elements = $$('[data-reveal]:not(.is-revealed)', root);
    if (!elements.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
  };

  /** Bitta hisoblagichni 0 dan maqsad qiymatgacha animatsiya qiladi. */
  const animateCounter = (el) => {
    const { formatNumber } = window.School26.utils;
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (!Number.isFinite(target)) return;

    const start = performance.now();
    const easeOut = (t) => 1 - (1 - t) ** 3;

    const tick = (now) => {
      const progress = Math.min((now - start) / COUNTER_DURATION, 1);
      el.textContent = formatNumber(target * easeOut(progress)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /** [data-count] hisoblagichlari ekranda ko'ringanda bir marta ishga tushadi. */
  const initCounters = (root = document) => {
    const { $$, prefersReducedMotion } = window.School26.utils;
    const counters = $$('[data-count]', root);
    if (!counters.length) return;

    // Qiymat allaqachon HTML'da yozilgan — animatsiya imkoni bo'lmasa shunday qoladi
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          animateCounter(entry.target);
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((el) => observer.observe(el));
  };

  window.School26 = Object.assign(window.School26 || {}, {
    animations: Object.freeze({ initReveal, initCounters }),
  });
})();
