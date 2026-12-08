/**
 * 26-maktab — yangiliklar: kartalar, kategoriya filtri va batafsil modal oyna.
 * Har bir yangilikning o'z havolasi bor: pages/news.html#<id>.
 */
(() => {
  'use strict';

  /** Sana bo'yicha kamayish tartibida (eng yangisi birinchi). */
  const sortedNews = () =>
    [...window.School26.data.news].sort((a, b) => String(b.date).localeCompare(String(a.date)));

  const isNewsPage = () => document.body.dataset.page === 'news';

  const detailHref = (id) =>
    isNewsPage() ? `#${encodeURIComponent(id)}` : `${window.School26.utils.basePath()}pages/news.html#${encodeURIComponent(id)}`;

  const cardTemplate = (item, i, headingLevel) => {
    const { escapeHTML, formatDate, imageTag, icon } = window.School26.utils;
    const h = headingLevel;
    return `<article class="news-card" data-reveal style="--reveal-delay:${(i % 3) * 0.08}s">
      <div class="news-card__media">
        ${imageTag(item.image, '', '(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw')}
        <span class="badge badge--gold">${escapeHTML(item.category)}</span>
      </div>
      <div class="news-card__body">
        <div class="news-card__meta">
          <span>${icon('calendar')}<time datetime="${escapeHTML(item.date)}">${escapeHTML(formatDate(item.date))}</time></span>
          <span>${icon('tag')}${escapeHTML(item.category)}</span>
        </div>
        <h${h}>${escapeHTML(item.title)}</h${h}>
        <p>${escapeHTML(item.excerpt)}</p>
        <a class="link-arrow" href="${detailHref(item.id)}" data-news-id="${escapeHTML(item.id)}">
          Batafsil o‘qish<span class="visually-hidden">: ${escapeHTML(item.title)}</span>${icon('arrow-right')}
        </a>
      </div>
    </article>`;
  };

  /** Batafsil ko'rish modal oynasi — lazy yaratiladi. */
  const createModal = () => {
    const { escapeHTML, formatDate, imageSources, icon, lockScroll } = window.School26.utils;
    let dialog = null;
    let returnFocusTo = null;

    const build = () => {
      dialog = document.createElement('dialog');
      dialog.className = 'modal';
      dialog.setAttribute('aria-labelledby', 'news-modal-title');
      document.body.append(dialog);

      dialog.addEventListener('click', (event) => {
        // Fon (backdrop) yoki yopish tugmasi bosilganda
        if (event.target === dialog || event.target.closest('[data-modal-close]')) dialog.close();
      });

      dialog.addEventListener('close', () => {
        lockScroll(false);
        if (isNewsPage() && window.location.hash) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        returnFocusTo?.focus?.();
      });
    };

    const open = (item, trigger) => {
      if (!item) return;
      if (!dialog) build();
      returnFocusTo = trigger || null;
      const { src, srcset } = imageSources(item.image);
      const paragraphs = (Array.isArray(item.body) ? item.body : [item.excerpt])
        .map((text) => `<p>${escapeHTML(text)}</p>`)
        .join('');
      // Tashqi havola tugmasi — faqat xavfsiz https:// manzillar uchun
      const linkUrl = typeof item.link?.url === 'string' && /^https:\/\//i.test(item.link.url) ? item.link.url : '';
      const linkButton = linkUrl
        ? `<p class="modal__actions"><a class="btn btn--gold" href="${escapeHTML(linkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.link.label || 'Batafsil')}${icon('external-link')}<span class="visually-hidden"> (yangi oynada)</span></a></p>`
        : '';

      dialog.innerHTML = `
        <button type="button" class="modal__close" data-modal-close aria-label="Yopish">${icon('x')}</button>
        <div class="modal__scroll">
          <div class="modal__media">
            <img src="${src}" srcset="${srcset}" sizes="(min-width: 860px) 820px, 100vw" width="1600" height="1000" alt="" decoding="async">
          </div>
          <div class="modal__body">
            <div class="news-card__meta">
              <span>${icon('calendar')}<time datetime="${escapeHTML(item.date)}">${escapeHTML(formatDate(item.date))}</time></span>
              <span>${icon('tag')}${escapeHTML(item.category)}</span>
            </div>
            <h2 id="news-modal-title">${escapeHTML(item.title)}</h2>
            ${paragraphs}
            ${linkButton}
          </div>
        </div>`;

      if (!dialog.open) {
        dialog.showModal();
        lockScroll(true);
      }
      dialog.querySelector('.modal__scroll').scrollTop = 0;
      if (isNewsPage()) history.replaceState(null, '', `#${encodeURIComponent(item.id)}`);
    };

    return { open };
  };

  const init = () => {
    const { $, $$, createChips, unique } = window.School26.utils;
    const lists = $$('[data-news-list]');
    if (!lists.length) return;

    const all = sortedNews();
    const byId = new Map(all.map((item) => [item.id, item]));
    const modal = createModal();

    lists.forEach((list) => {
      const limit = Number(list.dataset.limit) || all.length;
      const headingLevel = Number(list.dataset.heading) || 3;
      const filtersEl = $(`[data-news-filters="${list.id}"]`);
      const countEl = $(`[data-news-count="${list.id}"]`);
      let firstRender = true;

      const render = (category) => {
        const items = (category ? all.filter((n) => n.category === category) : all).slice(0, limit);
        list.innerHTML = items.length
          ? items.map((item, i) => cardTemplate(item, i, headingLevel)).join('')
          : '<p class="empty-state">Bu bo‘limda hozircha yangilik yo‘q.</p>';
        if (countEl) countEl.textContent = `${items.length} ta yangilik ko‘rsatilmoqda`;
        // Birinchi chizishni main.js'dagi umumiy initReveal kuzatadi
        if (!firstRender) list.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
        firstRender = false;
        list.dataset.ready = '';
      };

      list.addEventListener('click', (event) => {
        const link = event.target.closest('[data-news-id]');
        if (!link) return;
        // Ctrl/Cmd + bosish — yangi oynada ochishga ruxsat
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        modal.open(byId.get(link.dataset.newsId), link);
      });

      createChips(filtersEl, unique(all, 'category'), render);
      render('');
    });

    // Havola orqali to'g'ridan-to'g'ri ochish: news.html#<id>
    if (isNewsPage()) {
      const openFromHash = () => {
        const id = decodeURIComponent(window.location.hash.slice(1));
        if (id && byId.has(id)) modal.open(byId.get(id), null);
      };
      openFromHash();
      window.addEventListener('hashchange', openFromHash);
    }
  };

  window.School26 = Object.assign(window.School26 || {}, {
    news: Object.freeze({ init }),
  });
})();
