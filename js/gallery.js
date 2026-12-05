/**
 * 26-maktab — galereya: to'rni chizish, kategoriya filtrlari va lightbox.
 * Lightbox native <dialog> asosida (fokus boshqaruvi, Esc, top-layer).
 */
(() => {
  'use strict';

  const SWIPE_THRESHOLD = 50; // px

  /** Lightbox — bitta nusxa, birinchi ochilganda yaratiladi (lazy). */
  const createLightbox = () => {
    const { icon, imageSources, lockScroll } = window.School26.utils;
    let dialog = null;
    let items = [];
    let index = 0;
    let refs = {};
    let returnFocusTo = null;

    const build = () => {
      dialog = document.createElement('dialog');
      dialog.className = 'lightbox';
      dialog.setAttribute('aria-label', 'Rasmni kattalashtirib ko‘rish');
      dialog.innerHTML = `
        <div class="lightbox__top">
          <span class="lightbox__counter" aria-live="polite"></span>
          <button type="button" class="lightbox__btn" data-lb="close" aria-label="Yopish">${icon('x')}</button>
        </div>
        <div class="lightbox__stage">
          <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--prev" data-lb="prev" aria-label="Oldingi rasm">${icon('chevron-left')}</button>
          <figure class="lightbox__figure">
            <img class="lightbox__img" alt="" width="1600" height="1000" decoding="async">
          </figure>
          <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--next" data-lb="next" aria-label="Keyingi rasm">${icon('chevron-right')}</button>
        </div>
        <div class="lightbox__caption"><strong></strong><span></span></div>`;
      document.body.append(dialog);

      refs = {
        img: dialog.querySelector('.lightbox__img'),
        counter: dialog.querySelector('.lightbox__counter'),
        title: dialog.querySelector('.lightbox__caption strong'),
        category: dialog.querySelector('.lightbox__caption span'),
        prev: dialog.querySelector('[data-lb="prev"]'),
        next: dialog.querySelector('[data-lb="next"]'),
      };

      // Barcha tugmalar uchun bitta listener (delegation)
      dialog.addEventListener('click', (event) => {
        const action = event.target.closest('[data-lb]')?.dataset.lb;
        if (action === 'close') close();
        else if (action === 'prev') step(-1);
        else if (action === 'next') step(1);
        else if (event.target.matches('.lightbox__stage, .lightbox__figure')) close();
      });

      dialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') step(-1);
        else if (event.key === 'ArrowRight') step(1);
      });

      refs.img.addEventListener('load', () => refs.img.classList.remove('is-loading'));
      refs.img.addEventListener('error', () => {
        refs.img.classList.remove('is-loading');
        refs.img.alt = 'Rasmni yuklab bo‘lmadi';
      });

      // Sensorli ekranlar uchun swipe (passive listenerlar)
      let touchStartX = 0;
      const stage = dialog.querySelector('.lightbox__stage');
      stage.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const delta = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) > SWIPE_THRESHOLD) step(delta < 0 ? 1 : -1);
      }, { passive: true });

      // Esc yoki close() — har qanday yopilishda holatni tiklash
      dialog.addEventListener('close', () => {
        lockScroll(false);
        refs.img.removeAttribute('src');
        returnFocusTo?.focus?.();
      });
    };

    const preload = (i) => {
      const item = items[(i + items.length) % items.length];
      if (item) new Image().src = imageSources(item.image).large;
    };

    const render = () => {
      const item = items[index];
      if (!item) return;
      const { large } = imageSources(item.image);
      if (refs.img.getAttribute('src') !== large) {
        refs.img.classList.add('is-loading');
        refs.img.src = large;
      }
      refs.img.alt = item.title;
      refs.title.textContent = item.title;
      refs.category.textContent = item.category;
      refs.counter.textContent = `${index + 1} / ${items.length}`;
      const single = items.length < 2;
      refs.prev.hidden = single;
      refs.next.hidden = single;
      if (!single) {
        preload(index + 1);
        preload(index - 1);
      }
    };

    const step = (direction) => {
      if (items.length < 2) return;
      index = (index + direction + items.length) % items.length;
      render();
    };

    const open = (list, startIndex, trigger) => {
      if (!Array.isArray(list) || !list.length) return;
      if (!dialog) build();
      items = list;
      index = Math.min(Math.max(startIndex, 0), list.length - 1);
      returnFocusTo = trigger || document.activeElement;
      render();
      if (!dialog.open) {
        dialog.showModal();
        lockScroll(true);
      }
    };

    const close = () => dialog?.open && dialog.close();

    return { open, close };
  };

  /** Galereya to'rini chizadi. */
  const renderItems = (list, container, { compact, animate }) => {
    const { escapeHTML, imageTag, icon } = window.School26.utils;
    if (!list.length) {
      container.innerHTML = '<li class="empty-state">Bu bo‘limda hozircha rasm yo‘q.</li>';
      return;
    }
    container.innerHTML = list
      .map((item, i) => {
        // Katta (wide/tall) kataklar faqat bosh sahifadagi mozaika preview'da
        const layout = compact && item.layout ? ` class="is-${escapeHTML(item.layout)}"` : '';
        // Scroll animatsiyasi faqat birinchi chizishda; filtrlashda darhol ko'rinadi
        const reveal = animate ? ` data-reveal style="--reveal-delay:${(i % 4) * 0.06}s"` : '';
        return `<li${layout}${reveal}>
          <button type="button" class="gallery-item" data-index="${i}">
            ${imageTag(item.image, '', compact ? '(min-width: 1024px) 25vw, 50vw' : '(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw')}
            <span class="gallery-item__caption">
              <span><small>${escapeHTML(item.category)}</small>${escapeHTML(item.title)}<span class="visually-hidden"> — kattalashtirib ko‘rish</span></span>
              <span class="gallery-item__zoom">${icon('zoom-in')}</span>
            </span>
          </button>
        </li>`;
      })
      .join('');
  };

  /** Sahifadagi barcha [data-gallery] konteynerlarini ishga tushiradi. */
  const init = () => {
    const { $, $$, createChips, unique } = window.School26.utils;
    const { gallery } = window.School26.data;
    const containers = $$('[data-gallery]');
    if (!containers.length) return;

    const lightbox = createLightbox();

    containers.forEach((container) => {
      const limit = Number(container.dataset.limit) || gallery.length;
      const compact = container.dataset.gallery === 'preview';
      const filtersEl = $(`[data-gallery-filters="${container.id}"]`);
      let visible = [];
      let firstRender = true;

      const update = (category) => {
        visible = (category ? gallery.filter((item) => item.category === category) : gallery).slice(0, limit);
        renderItems(visible, container, { compact, animate: firstRender });
        firstRender = false;
        container.dataset.ready = '';
      };

      container.addEventListener('click', (event) => {
        const button = event.target.closest('.gallery-item');
        if (!button) return;
        lightbox.open(visible, Number(button.dataset.index), button);
      });

      createChips(filtersEl, unique(gallery, 'category'), update);
      update('');
    });
  };

  window.School26 = Object.assign(window.School26 || {}, {
    gallery: Object.freeze({ init }),
  });
})();
