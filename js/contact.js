/**
 * 26-maktab — aloqa formasi: frontend validatsiya.
 *
 * DIQQAT: Sayt statik (backend yo'q). Forma ma'lumotlarni HECH QAYERGA
 * YUBORMAYDI — faqat to'g'ri to'ldirilganini tekshiradi. Haqiqiy yuborish
 * uchun backend yoki forma xizmatini ulash kerak (submit handler'ga qarang).
 */
(() => {
  'use strict';

  const MESSAGE_MIN = 20;
  const MESSAGE_MAX = 1000;

  /** Har bir maydon uchun tekshiruv qoidasi: xato matni yoki '' qaytaradi. */
  const RULES = {
    fullName: (value) => {
      const v = value.trim();
      if (!v) return 'Iltimos, ismingizni kiriting.';
      if (v.length < 3) return 'Ism kamida 3 ta belgidan iborat bo‘lishi kerak.';
      if (!/^[\p{L}\s‘’ʻʼ'`.-]+$/u.test(v)) return 'Ismda faqat harflar bo‘lishi kerak.';
      return '';
    },
    phone: (value) => {
      const digits = value.replace(/\D/g, '');
      if (!digits) return 'Iltimos, telefon raqamingizni kiriting.';
      const local = digits.startsWith('998') ? digits.slice(3) : digits;
      if (local.length !== 9) return 'Raqam +998 XX XXX XX XX formatida bo‘lishi kerak.';
      return '';
    },
    email: (value) => {
      const v = value.trim();
      if (!v) return ''; // ixtiyoriy maydon
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Elektron pochta manzili noto‘g‘ri.';
    },
    subject: (value) => (value ? '' : 'Iltimos, murojaat mavzusini tanlang.'),
    message: (value) => {
      const length = value.trim().length;
      if (!length) return 'Iltimos, xabaringizni yozing.';
      if (length < MESSAGE_MIN) return `Xabar kamida ${MESSAGE_MIN} ta belgidan iborat bo‘lishi kerak.`;
      if (length > MESSAGE_MAX) return `Xabar ${MESSAGE_MAX} ta belgidan oshmasligi kerak.`;
      return '';
    },
    consent: (_value, input) => (input.checked ? '' : 'Davom etish uchun roziligingizni belgilang.'),
  };

  /** Telefonni chiroyli formatga keltirish: +998 90 123 45 67 */
  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '');
    const local = (digits.startsWith('998') ? digits.slice(3) : digits).slice(0, 9);
    if (local.length !== 9) return value;
    return `+998 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5, 7)} ${local.slice(7)}`;
  };

  const init = () => {
    const { $, icon } = window.School26.utils;
    const form = $('[data-contact-form]');
    if (!form) return;

    const status = $('[data-form-status]', form);
    const counter = $('[data-char-count]', form);
    const fields = Object.keys(RULES)
      .map((name) => form.elements.namedItem(name))
      .filter(Boolean);
    const touched = new Set();

    const setError = (input, message) => {
      const field = input.closest('.field');
      const errorEl = field?.querySelector('.field__error span');
      field?.classList.toggle('has-error', Boolean(message));
      input.setAttribute('aria-invalid', String(Boolean(message)));
      if (errorEl) errorEl.textContent = message;
    };

    const validate = (input) => {
      const message = RULES[input.name]?.(input.value, input) ?? '';
      setError(input, message);
      return !message;
    };

    const showStatus = (type, html) => {
      status.className = `form-status form-status--${type} is-visible`;
      status.innerHTML = `${icon(type === 'success' ? 'circle-check' : 'circle-alert')}<div>${html}</div>`;
    };

    const updateCounter = () => {
      if (!counter || !form.elements.message) return;
      counter.textContent = `${form.elements.message.value.trim().length} / ${MESSAGE_MAX}`;
    };

    // Delegation: forma darajasida bitta listener
    form.addEventListener('focusout', (event) => {
      const input = event.target;
      if (!RULES[input.name]) return;
      if (input.name === 'phone' && !RULES.phone(input.value)) input.value = formatPhone(input.value);
      touched.add(input.name);
      validate(input);
    });

    form.addEventListener('input', (event) => {
      const input = event.target;
      if (input.name === 'message') updateCounter();
      // Xato ko'rsatilgan maydonni yozish davomida qayta tekshirish
      if (touched.has(input.name)) validate(input);
    });

    form.addEventListener('change', (event) => {
      if (event.target.type === 'checkbox' || event.target.tagName === 'SELECT') {
        touched.add(event.target.name);
        validate(event.target);
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      fields.forEach((input) => touched.add(input.name));
      const invalid = fields.filter((input) => !validate(input));

      if (invalid.length) {
        showStatus('error', `<p>Formada ${invalid.length} ta xato bor. Iltimos, belgilangan maydonlarni tuzating.</p>`);
        invalid[0].focus();
        return;
      }

      /*
       * Bu yerda backend'ga yuborish kodi bo'lishi kerak, masalan:
       *   await fetch('/api/contact', { method: 'POST', body: new FormData(form) });
       * Hozircha sayt statik — ma'lumot yuborilmaydi.
       */
      showStatus(
        'success',
        '<p><strong>Forma to‘g‘ri to‘ldirildi.</strong> Diqqat: sayt hozircha statik versiyada ishlaydi, shuning uchun xabaringiz <strong>maktabga yuborilmadi</strong>. Iltimos, maktab bilan telefon orqali yoki bevosita tashrif buyurib bog‘laning.</p>'
      );
      form.reset();
      touched.clear();
      fields.forEach((input) => setError(input, ''));
      updateCounter();
      status.focus();
    });

    updateCounter();
  };

  window.School26 = Object.assign(window.School26 || {}, {
    contact: Object.freeze({ init }),
  });
})();
