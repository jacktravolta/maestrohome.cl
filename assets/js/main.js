(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const header = document.getElementById('site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav-principal');

  /* Header con sombra al hacer scroll */
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* Menú móvil */
  const closeNav = () => {
    if (!navToggle || !nav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
    nav.classList.remove('is-open');
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Abrir menú de navegación' : 'Cerrar menú de navegación');
      nav.classList.toggle('is-open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });

    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('is-open')) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1120) closeNav();
    });
  }

  /* Año del footer */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Modo día / noche */
  const themeToggles = document.querySelectorAll('[data-theme-toggle]');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme, persist = true) => {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    themeToggles.forEach((button) => {
      button.setAttribute('aria-pressed', String(isDark));
      button.setAttribute('aria-label', isDark ? 'Activar modo día' : 'Activar modo noche');
      button.setAttribute('title', isDark ? 'Cambiar a modo día' : 'Cambiar a modo noche');
    });
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#0b1b2e' : '#102F52');
    if (persist) {
      try { localStorage.setItem('mh-theme', isDark ? 'dark' : 'light'); } catch (_) { /* sin almacenamiento */ }
    }
  };

  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light', false);
  themeToggles.forEach((button) => button.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  }));

  /* Animación de aparición (progressive enhancement) */
  const revealItems = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* Galería de propuestas (carrusel accesible) */
  const gallery = document.getElementById('galeria-propuestas');
  if (gallery) {
    const track = gallery.querySelector('#gallery-track');
    const viewport = gallery.querySelector('.gallery__viewport');
    const slides = Array.from(gallery.querySelectorAll('.gallery__slide'));
    const thumbs = Array.from(gallery.querySelectorAll('.gallery__thumb'));
    const currentLabel = gallery.querySelector('#gallery-current');
    const prevBtn = gallery.querySelector('[data-gallery-nav="prev"]');
    const nextBtn = gallery.querySelector('[data-gallery-nav="next"]');
    const total = slides.length;
    let index = 0;

    const pad = (value) => String(value).padStart(2, '0');

    const goTo = (next) => {
      if (!total) return;
      index = ((next % total) + total) % total;
      if (track) track.style.transform = `translateX(-${index * 100}%)`;
      if (currentLabel) currentLabel.textContent = pad(index + 1);
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.setAttribute('aria-hidden', String(!active));
        if (active) slide.removeAttribute('inert');
        else slide.setAttribute('inert', '');
      });
      thumbs.forEach((thumb, i) => {
        if (i === index) thumb.setAttribute('aria-current', 'true');
        else thumb.removeAttribute('aria-current');
      });
    };

    gallery.classList.add('is-ready');
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(index + 1));
    thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => goTo(i)));

    gallery.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    /* Deslizar con el dedo o el mouse */
    let startX = null;
    let startY = null;
    let tracking = false;

    if (viewport) {
      viewport.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        if (event.target.closest('a, button')) return;
        startX = event.clientX;
        startY = event.clientY;
        tracking = true;
      });
      viewport.addEventListener('pointerup', (event) => {
        if (!tracking || startX === null || startY === null) return;
        tracking = false;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        startX = null;
        startY = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) goTo(index + (dx < 0 ? 1 : -1));
      });
      viewport.addEventListener('pointercancel', () => {
        tracking = false;
        startX = null;
        startY = null;
      });
    }

    goTo(0);
  }

  /* Formulario de contacto */
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = document.getElementById('form-submit');
  const submitLabel = submitBtn ? submitBtn.querySelector('.btn__label') : null;
  const statusBox = document.getElementById('form-status');
  const timestamp = document.getElementById('_t');

  const setTimestamp = () => {
    if (timestamp) timestamp.value = String(Date.now());
  };
  setTimestamp();

  const showStatus = (type, message, link = null) => {
    if (!statusBox) return;
    statusBox.textContent = message;
    if (link) {
      statusBox.append(' ');
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.target = '_blank';
      anchor.rel = 'noopener';
      anchor.textContent = link.label;
      anchor.style.fontWeight = '600';
      anchor.style.textDecoration = 'underline';
      statusBox.append(anchor);
    }
    statusBox.classList.remove('form__status--ok', 'form__status--error');
    statusBox.classList.add('is-visible', type === 'ok' ? 'form__status--ok' : 'form__status--error');
  };

  /* Alternativa cuando el envío por correo no está disponible (por ejemplo, en un sitio estático) */
  const buildWhatsAppUrl = () => {
    const value = (selector) => {
      const field = form.querySelector(selector);
      return field ? field.value.trim() : '';
    };
    const select = form.querySelector('#tipo');
    const tipoLabel = select && select.value
      ? (select.options[select.selectedIndex]?.textContent || '').trim()
      : '';
    const lines = [
      'Hola, quiero cotizar un requerimiento para mi propiedad.',
      value('#nombre') && `Nombre: ${value('#nombre')}`,
      value('#email') && `Correo: ${value('#email')}`,
      value('#telefono') && `Teléfono: ${value('#telefono')}`,
      tipoLabel && `Tipo de requerimiento: ${tipoLabel}`,
      value('#mensaje') && `Detalle: ${value('#mensaje')}`,
    ].filter(Boolean);
    return `https://wa.me/56985810852?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const markInvalid = (fields) => {
    form.querySelectorAll('input, select, textarea').forEach((field) => field.removeAttribute('aria-invalid'));
    fields.forEach((field) => field.setAttribute('aria-invalid', 'true'));
  };

  form.addEventListener('input', (event) => {
    if (event.target.matches('input, select, textarea')) event.target.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const invalid = [];
    form.querySelectorAll('input[required], select[required], textarea[required]').forEach((field) => {
      const empty = field.type === 'checkbox' ? !field.checked : !field.value.trim();
      if (empty || !field.checkValidity()) invalid.push(field);
    });

    const email = form.querySelector('#email');
    if (email && email.value.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      invalid.push(email);
    }

    if (invalid.length) {
      markInvalid(invalid);
      showStatus('error', 'Revisa los campos destacados: falta información obligatoria o hay un dato con un formato que no reconocemos.');
      invalid[0].focus();
      return;
    }

    if (submitBtn) {
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;
    }
    if (submitLabel) submitLabel.textContent = 'Enviando…';
    if (statusBox) statusBox.classList.remove('is-visible');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch (_) {
        payload = null;
      }

      if (response.ok && payload && payload.ok) {
        form.reset();
        setTimestamp();
        markInvalid([]);
        showStatus('ok', payload.message || '¡Gracias! Recibimos tu solicitud y te responderemos a la brevedad.');
      } else {
        showStatus(
          'error',
          (payload && payload.message) || 'No pudimos enviar tu mensaje en este momento. Inténtalo nuevamente en unos minutos o escríbenos por WhatsApp:',
          { href: buildWhatsAppUrl(), label: 'Abrir WhatsApp con mi mensaje' }
        );
      }
    } catch (_) {
      showStatus(
        'error',
        'No pudimos conectar con el servidor. Revisa tu conexión e inténtalo otra vez, o escríbenos por WhatsApp:',
        { href: buildWhatsAppUrl(), label: 'Abrir WhatsApp con mi mensaje' }
      );
    } finally {
      if (submitBtn) {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
      }
      if (submitLabel) submitLabel.textContent = 'Enviar solicitud';
    }
  });
})();
