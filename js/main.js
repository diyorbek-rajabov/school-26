/**
 * 26-maktab — ilovaning kirish nuqtasi.
 * 1) data.js'dagi umumiy ma'lumotlarni sahifaga joylaydi (aloqa, ijtimoiy tarmoqlar, statistika);
 * 2) mavjud modullarni xavfsiz (safeRun) ishga tushiradi.
 * Sahifada faqat kerakli modullar ulanadi — yo'q modul shunchaki o'tkazib yuboriladi.
 */
(() => {
  'use strict';

  const app = window.School26;
  if (!app?.utils || !app?.data) {
    console.error('[26-maktab] utils.js yoki data.js yuklanmadi.');
    return;
  }

  const { $$, escapeHTML, icon, formatNumber, safeRun } = app.utils;
  const { school, social, stats } = app.data;

  /**
   * [data-school="phone|email|address|workHours"] elementlarini to'ldiradi.
   * Telefon/email kiritilgan bo'lsa — bosiladigan havola (tel:/mailto:) yaratiladi,
   * aks holda oddiy matn qoladi (soxta havola bo'lmasligi uchun).
   */
  const renderSchoolInfo = () => {
    const fallbacks = {
      phone: 'Telefon raqami kiritiladi',
      email: 'Elektron pochta kiritiladi',
    };

    $$('[data-school]').forEach((el) => {
      const key = el.dataset.school;
      const value = school[key];
      const text = value || fallbacks[key] || '';

      const href =
        key === 'phone' && value ? `tel:${value.replace(/[^\d+]/g, '')}`
          : key === 'email' && value ? `mailto:${value}`
            : '';

      if (href) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = text;
        el.replaceChildren(link);
      } else {
        el.textContent = text;
      }
    });
  };

  /** Ijtimoiy tarmoqlar ro'yxati. URL bo'lmasa — faol bo'lmagan belgi. */
  const renderSocial = () => {
    $$('[data-social]').forEach((list) => {
      list.innerHTML = social
        .map(({ name, icon: iconName, url }) => {
          const safeName = escapeHTML(name);
          if (url) {
            return `<li><a class="social__link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="${safeName} (yangi oynada)">${icon(iconName)}</a></li>`;
          }
          return `<li><span class="social__link is-disabled" role="img" aria-label="${safeName}: havola hali qo‘shilmagan" title="${safeName}: havola hali qo‘shilmagan">${icon(iconName)}</span></li>`;
        })
        .join('');
    });
  };

  /** Statistika kartalari. */
  const renderStats = () => {
    $$('[data-stats]').forEach((container) => {
      container.innerHTML = stats
        .map(
          (s, i) => `<div class="stat" data-reveal style="--reveal-delay:${i * 0.08}s">
            <span class="stat__icon">${icon(s.icon)}</span>
            <span class="stat__value" data-count="${Number(s.value) || 0}" data-suffix="${escapeHTML(s.suffix)}">${formatNumber(Number(s.value) || 0)}${escapeHTML(s.suffix)}</span>
            <span class="stat__label">${escapeHTML(s.label)}</span>
          </div>`
        )
        .join('');
    });
  };

  const renderYear = () => {
    $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
  };

  const boot = () => {
    safeRun('school-info', renderSchoolInfo);
    safeRun('social', renderSocial);
    safeRun('stats', renderStats);
    safeRun('year', renderYear);

    if (app.navigation) {
      safeRun('mobile-menu', app.navigation.initMobileMenu);
      safeRun('scroll-state', app.navigation.initScrollState);
    }
    // Ro'yxatlar avval chiziladi, keyin umumiy reveal/counter kuzatuvchilari ulanadi
    if (app.news) safeRun('news', app.news.init);
    if (app.teachers) safeRun('teachers', app.teachers.init);
    if (app.gallery) safeRun('gallery', app.gallery.init);
    if (app.contact) safeRun('contact', app.contact.init);
    if (app.animations) {
      safeRun('reveal', () => app.animations.initReveal());
      safeRun('counters', () => app.animations.initCounters());
    }
  };

  // Skriptlar `defer` bilan ulangan — DOM tayyor, lekin ehtiyot uchun tekshiramiz
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
