/**
 * 26-maktab — o'qituvchilar: kartalar, bo'lim filtri va qidiruv (debounce).
 */
(() => {
  'use strict';

  const cardTemplate = (t, i) => {
    const { escapeHTML, icon, basePath } = window.School26.utils;
    const initials = (t.initials || t.name || '?').slice(0, 2).toUpperCase();
    const portrait = t.photo
      ? `<img class="avatar avatar--photo" src="${basePath()}assets/images/teachers/${encodeURIComponent(t.photo)}.webp" width="200" height="200" alt="${escapeHTML(t.name)}" loading="lazy" decoding="async">`
      : `<span class="avatar" aria-hidden="true">${escapeHTML(initials)}</span>`;
    const position = t.since ? `${t.position} · ${t.since}-yildan` : t.position;
    return `<article class="person-card" data-reveal style="--reveal-delay:${(i % 4) * 0.07}s">
      <div class="person-card__portrait">
        ${portrait}
        <span class="badge badge--gold person-card__subject">${escapeHTML(t.subject)}</span>
      </div>
      <div class="person-card__body">
        <h3>${escapeHTML(t.name)}</h3>
        <p>${escapeHTML(position)}</p>
        <div class="person-card__meta">${icon('layers')}<span>${escapeHTML(t.department)}</span></div>
      </div>
    </article>`;
  };

  const init = () => {
    const { $, $$, createChips, unique, debounce, normalize } = window.School26.utils;
    const { teachers } = window.School26.data;

    $$('[data-teacher-list]').forEach((list) => {
      const limit = Number(list.dataset.limit) || teachers.length;
      const filtersEl = $(`[data-teacher-filters="${list.id}"]`);
      const searchEl = $(`[data-teacher-search="${list.id}"]`);
      const countEl = $(`[data-teacher-count="${list.id}"]`);
      const state = { department: '', query: '' };
      let firstRender = true;

      const render = () => {
        const query = normalize(state.query);
        const items = teachers
          .filter((t) => !state.department || t.department === state.department)
          .filter((t) => !query || normalize(`${t.name} ${t.subject} ${t.position} ${t.department}`).includes(query))
          .slice(0, limit);

        list.innerHTML = items.length
          ? items.map(cardTemplate).join('')
          : '<p class="empty-state">So‘rovingiz bo‘yicha o‘qituvchi topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</p>';

        if (countEl) countEl.textContent = `${items.length} ta o‘qituvchi topildi`;
        // Birinchi chizishni main.js'dagi umumiy initReveal kuzatadi
        if (!firstRender) list.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
        firstRender = false;
        list.dataset.ready = '';
      };

      createChips(filtersEl, unique(teachers, 'department').sort((a, b) => a.localeCompare(b, 'uz')), (department) => {
        state.department = department;
        render();
      });

      searchEl?.addEventListener(
        'input',
        debounce((event) => {
          state.query = event.target.value;
          render();
        }, 180)
      );

      render();
    });
  };

  window.School26 = Object.assign(window.School26 || {}, {
    teachers: Object.freeze({ init }),
  });
})();
