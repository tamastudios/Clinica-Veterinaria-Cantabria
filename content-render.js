/* ============================================================
   CLÍNICA VETERINÀRIA CANTÀBRIA — content-render.js
   Pinta en la web pública el contingut editat des del panell
   d'administració (textos, FAQ, ressenyes, patrocinadors).
   NO conté cap lògica d'accés ni contrasenyes: el panell privat
   viu només a admin.html, que és l'únic lloc on es descarrega
   el codi de verificació del codi d'accés.
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'cantabria-admin-data';

  var PUBLIC_DEFAULTS = {
    v: 1,
    textOv: { ca: {}, es: {} },
    faqOv: { ca: null, es: null },
    rating: { avg: '4,6', count: '274' },
    reviews: [
      { author: 'Noelia Lorite González', stars: 5, date: '', text: 'Llevo desde que mi perrita Kira era cachorro viniendo a este centro (ahora tiene 12 años), y debo decir que la atención siempre ha sido excelente.' },
      { author: 'María del Carmen Del Águila', stars: 5, date: '', text: 'Excelente. Tiene unos veterinarios que demuestran su vocación de amor y atención con los animales.' },
      { author: 'Santiago Moreno', stars: 5, date: '', text: 'Muy competentes y cariñosos con nuestro perro.' }
    ],
    sponsors: []
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return clone(PUBLIC_DEFAULTS);
      var d = JSON.parse(raw);
      var out = clone(PUBLIC_DEFAULTS);
      Object.keys(d || {}).forEach(function (k) { if (k !== 'pin') out[k] = d[k]; });
      out.textOv = Object.assign({ ca: {}, es: {} }, d.textOv || {});
      out.faqOv = Object.assign({ ca: null, es: null }, d.faqOv || {});
      out.rating = Object.assign(clone(PUBLIC_DEFAULTS.rating), d.rating || {});
      if (!Array.isArray(out.reviews)) out.reviews = clone(PUBLIC_DEFAULTS.reviews);
      if (!Array.isArray(out.sponsors)) out.sponsors = [];
      return out;
    } catch (e) { return clone(PUBLIC_DEFAULTS); }
  }

  var DATA = load();

  function esc(str) {
    var div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* Solo se permiten vídeos de YouTube, Vimeo o archivos mp4 propios (https). */
  function videoEmbed(url) {
    if (!url || !/^https:\/\//i.test(url)) return null;
    var m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,20})/i);
    if (m) return { kind: 'iframe', src: 'https://www.youtube-nocookie.com/embed/' + m[1] };
    m = url.match(/vimeo\.com\/(\d{4,})/i);
    if (m) return { kind: 'iframe', src: 'https://player.vimeo.com/video/' + m[1] };
    if (/\.mp4(\?.*)?$/i.test(url)) return { kind: 'video', src: url };
    return null;
  }

  /* ============================================================
     HOOKS PÚBLICOS (los usa script.js)
     ============================================================ */
  window.__cvOv = function (lang, key) {
    var o = DATA.textOv[lang];
    if (o && Object.prototype.hasOwnProperty.call(o, key) && o[key] !== '') return o[key];
    return null;
  };
  window.__cvFaqItems = function (lang) {
    var f = DATA.faqOv[lang];
    return (Array.isArray(f) && f.length) ? f : null;
  };
  window.__cvAfterI18n = function (lang) {
    renderPublicReviews(lang);
    renderSponsors();
  };

  /* ============================================================
     RENDER PÚBLICO — RESEÑAS
     ============================================================ */
  function starsSvg(rating) {
    var out = '';
    for (var i = 0; i < 5; i++) {
      out += '<svg viewBox="0 0 24 24" fill="' + (i < rating ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.5"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
    }
    return out;
  }

  function renderPublicReviews(lang) {
    var grid = document.getElementById('reviews-grid');
    if (!grid || !DATA.reviews.length) return;
    grid.innerHTML = DATA.reviews.map(function (r) {
      var author = r.author || 'Google';
      var rating = Math.max(1, Math.min(5, parseInt(r.stars, 10) || 5));
      return '<article class="review-card">' +
        '<div class="review-card-head">' +
          '<div class="review-avatar" aria-hidden="true">' + esc(author.charAt(0).toUpperCase()) + '</div>' +
          '<div><div class="review-name">' + esc(author) + '</div>' +
          '<div class="review-date">' + esc(r.date || 'Google') + '</div></div>' +
        '</div>' +
        '<div class="review-stars" aria-label="' + rating + ' de 5">' + starsSvg(rating) + '</div>' +
        '<p class="review-text">' + esc(r.text) + '</p>' +
      '</article>';
    }).join('');

    var summary = document.querySelector('.reviews-summary-text');
    if (summary && DATA.rating.avg) {
      var label = (lang === 'es')
        ? DATA.rating.avg + ' / 5 · ' + DATA.rating.count + ' opiniones en Google'
        : DATA.rating.avg + ' / 5 · ' + DATA.rating.count + ' opinions a Google';
      summary.textContent = label;
    }
  }

  /* ============================================================
     RENDER PÚBLICO — PATROCINADORES
     ============================================================ */
  function renderSponsors() {
    var section = document.getElementById('patrocinadors');
    var grid = document.getElementById('sponsors-grid');
    if (!section || !grid) return;
    if (!DATA.sponsors.length) { section.hidden = true; grid.innerHTML = ''; return; }
    section.hidden = false;

    grid.innerHTML = '';
    DATA.sponsors.forEach(function (s) {
      var card = el('article', { 'class': 'sponsor-card' });
      var media = null;

      if (s.type === 'video') {
        var v = videoEmbed(s.video);
        if (v && v.kind === 'iframe') {
          media = el('div', { 'class': 'sponsor-video' });
          var ifr = el('iframe', {
            src: v.src, title: s.name || 'Vídeo', loading: 'lazy',
            allow: 'accelerometer; encrypted-media; picture-in-picture', allowfullscreen: ''
          });
          media.appendChild(ifr);
        } else if (v && v.kind === 'video') {
          media = el('div', { 'class': 'sponsor-video' });
          var vid = el('video', { src: v.src, controls: '', preload: 'metadata' });
          media.appendChild(vid);
        }
      } else if (s.img) {
        media = el('div', { 'class': 'sponsor-img' });
        var img = el('img', { src: s.img, alt: s.name || '', loading: 'lazy' });
        media.appendChild(img);
      }

      if (media) card.appendChild(media);
      if (s.name) card.appendChild(el('div', { 'class': 'sponsor-name' }, esc(s.name)));

      if (s.link && /^https?:\/\//i.test(s.link)) {
        var wrap = el('a', { href: s.link, target: '_blank', rel: 'noopener nofollow', 'class': 'sponsor-link', 'aria-label': s.name || 'Patrocinador' });
        wrap.appendChild(card);
        grid.appendChild(wrap);
      } else {
        grid.appendChild(card);
      }
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function currentLang() { return document.documentElement.lang === 'es' ? 'es' : 'ca'; }

  function init() {
    /* El panell privat ja no viu en aquesta pàgina: si algú encara
       prova d'obrir-lo amb #admin (costum de l'antiga versió),
       el portem a la pàgina dedicada. */
    if (location.hash === '#admin') {
      location.replace('admin.html');
      return;
    }
    if (window.__cvApplyI18n) {
      window.__cvApplyI18n(currentLang());
    } else {
      renderPublicReviews(currentLang());
      renderSponsors();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
