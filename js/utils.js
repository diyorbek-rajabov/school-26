/**
 * 26-maktab — umumiy yordamchi funksiyalar.
 * Boshqa modullar bularni School26.utils orqali ishlatadi.
 */
(() => {
  'use strict';

  const MONTHS = [
    'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
    'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr',
  ];

  const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  /** Matnni HTML ichiga xavfsiz joylash uchun ekranlaydi (XSS'dan himoya). */
  const escapeHTML = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /** Funksiyani oxirgi chaqiruvdan `wait` ms o'tgach bir marta bajaradi. */
  const debounce = (fn, wait = 200) => {
    let timer = 0;
    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn(...args), wait);
    };
  };

  /** '2026-09-02' -> '2-sentabr, 2026'. Noto'g'ri sana bo'lsa, asl qiymat qaytadi. */
  const formatDate = (isoDate) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate));
    if (!match) return String(isoDate ?? '');
    const [, year, month, day] = match;
    const monthName = MONTHS[Number(month) - 1];
    return monthName ? `${Number(day)}-${monthName}, ${year}` : String(isoDate);
  };

  /** Raqamni o'zbekcha formatda ko'rsatadi: 1200 -> "1 200". */
  const formatNumber = (value) =>
    Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  /** Sahifaning ildiz papkaga nisbatan yo'li: <html data-base="../">. */
  const basePath = () => document.documentElement.dataset.base || '';

  /** Lucide ikonkasi uchun SVG markup (sprite'dan). */
  const icon = (name, className = '') =>
    `<svg class="icon ${className}" aria-hidden="true" focusable="false"><use href="#i-${escapeHTML(name)}"></use></svg>`;

  /** Rasm manbalari: 400w (telefon kataklari), 800w va 1600w WebP. */
  const imageSources = (name) => {
    const root = `${basePath()}assets/images/${encodeURIComponent(name)}`;
    return {
      src: `${root}-800.webp`,
      large: `${root}-1600.webp`,
      srcset: `${root}-400.webp 400w, ${root}-800.webp 800w, ${root}-1600.webp 1600w`,
    };
  };

  /** Lazy-load qilinadigan <img> markup — o'lchamlar CLS'ning oldini oladi. */
  const imageTag = (name, alt, sizes = '(min-width: 1024px) 33vw, 100vw') => {
    const { src, srcset } = imageSources(name);
    return `<img src="${src}" srcset="${srcset}" sizes="${sizes}" width="800" height="500" alt="${escapeHTML(alt)}" loading="lazy" decoding="async">`;
  };

  /** Foydalanuvchi "harakatni kamaytirish"ni tanlaganmi. */
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Modulni xavfsiz ishga tushiradi: bitta moduldagi xato boshqalarini to'xtatmaydi. */
  const safeRun = (label, fn) => {
    try {
      fn();
    } catch (error) {
      console.error(`[26-maktab] "${label}" modulida xato:`, error);
    }
  };

  /** Matnni qidiruv uchun normallashtiradi (registr va apostrof turlari). */
  const normalize = (value) =>
    String(value ?? '')
      .toLocaleLowerCase('uz')
      .replace(/[‘’ʻʼ`']/g, "'")
      .trim();

  /** Body skrollini qulflash/ochish (modal va menyu uchun). */
  const lockScroll = (locked) => document.body.classList.toggle('is-locked', locked);

  /**
   * Filtr tugmalari (chips) guruhini yaratadi va boshqaradi.
   * Event delegation: butun guruhga bitta listener.
   */
  const createChips = (container, values, onChange, allLabel = 'Barchasi') => {
    if (!container) return;
    const options = [allLabel, ...values];
    container.innerHTML = options
      .map(
        (value, index) =>
          `<button type="button" class="chip" data-value="${index === 0 ? '' : escapeHTML(value)}" aria-pressed="${index === 0}">${escapeHTML(value)}</button>`
      )
      .join('');

    container.addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip || chip.getAttribute('aria-pressed') === 'true') return;
      $$('.chip', container).forEach((btn) => btn.setAttribute('aria-pressed', String(btn === chip)));
      onChange(chip.dataset.value);
    });
  };

  /** Massivdagi noyob qiymatlar (tartib saqlanadi). */
  const unique = (items, key) => [...new Set(items.map((item) => item[key]).filter(Boolean))];

  window.School26 = Object.assign(window.School26 || {}, {
    utils: Object.freeze({
      $, $$, escapeHTML, debounce, formatDate, formatNumber, basePath, icon,
      imageSources, imageTag, prefersReducedMotion, safeRun, normalize,
      lockScroll, createChips, unique,
    }),
  });
})();
