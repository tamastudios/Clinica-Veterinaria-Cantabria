/* ============================================================
   CLÍNICA VETERINÀRIA CANTÀBRIA — admin.js
   Panel de administración + contenido editable.
   - Este archivo SOLO se carga en admin.html (no en index.html), para
     que los visitantes normales nunca descarguen el código de
     verificación del PIN. Acceso: abrir admin.html.
   - PIN con hash PBKDF2-SHA256, 300.000 iteraciones (nunca en claro) +
     bloqueo anti fuerza bruta persistente (localStorage).
   - Edita: textos (CA/ES), FAQ, reseñas y patrocinadores.
   - La interfaz del panel sigue el idioma de la web (CA por defecto).
   - Persistencia en localStorage del navegador.
   ============================================================ */
(function () {
  'use strict';

  /* ============================================================
     DATOS
     ============================================================ */
  var KEY = 'cantabria-admin-data';
  var SALT = 'CV$26#bcn';
  var PBKDF2_ITERATIONS = 300000;

  var DEFAULTS = {
    v: 1,
    /* PIN por defecto: "cantabria" (hash PBKDF2-SHA256, 300.000 iteraciones — cámbialo desde Seguridad) */
    pin: '670a288cc9afada49b4d3d257b1f33496c5acebfa2cb158c93ca361f10c2258c',
    textOv: { ca: {}, es: {} },
    faqOv: { ca: null, es: null },
    rating: { avg: '4,6', count: '274' },
    /* Reseñas reales de Google del Centro Veterinario Cantabria */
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
      if (!raw) return clone(DEFAULTS);
      var d = JSON.parse(raw);
      var out = clone(DEFAULTS);
      Object.keys(d || {}).forEach(function (k) { out[k] = d[k]; });
      out.textOv = Object.assign({ ca: {}, es: {} }, d.textOv || {});
      out.faqOv = Object.assign({ ca: null, es: null }, d.faqOv || {});
      out.rating = Object.assign(clone(DEFAULTS.rating), d.rating || {});
      if (!Array.isArray(out.reviews)) out.reviews = clone(DEFAULTS.reviews);
      if (!Array.isArray(out.sponsors)) out.sponsors = [];
      return out;
    } catch (e) { return clone(DEFAULTS); }
  }

  var DATA = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(DATA)); return true; }
    catch (e) { console.warn('[Admin] No se pudo guardar:', e); return false; }
  }

  /* ============================================================
     IDIOMA DEL PANEL
     El panel sigue el idioma activo de la web (CA por defecto).
     ============================================================ */
  function currentLang() { return document.documentElement.lang === 'es' ? 'es' : 'ca'; }

  var ADM_T = {
    ca: {
      locked: 'Panell bloquejat. Espera {m} min.',
      gateTitle: 'Panell privat',
      gateDesc: 'Introdueix el codi d\'accés per editar la web.',
      gateCode: 'Codi',
      gateEnter: 'Entrar',
      gateBack: '← Tornar a la web',
      wrongOne: 'Codi incorrecte — queda 1 intent.',
      wrongMany: 'Codi incorrecte — queden {n} intents.',
      tooMany: 'Massa intents. Panell bloquejat 5 minuts.',
      brand: '🐾 Panell — Clínica Veterinària Cantàbria',
      exit: '← Veure la web',
      save: '💾 Desar canvis',
      saved: '✓ Canvis desats',
      saveErr: '⚠️ No s\'ha pogut desar (emmagatzematge ple).',
      tabTextos: '📝 Textos', tabFaq: '❓ FAQ', tabReviews: '⭐ Ressenyes', tabSponsors: '🤝 Patrocinadors', tabSecurity: '🔒 Seguretat',
      txTitle: 'Textos de la web',
      txHint: 'Edita qualsevol text en català i castellà. Si deixes un camp buit, es fa servir el text original. Prem <b>Desar canvis</b> en acabar.',
      txNoDict: 'Error: diccionari de textos no disponible.',
      faqTitle: 'Preguntes freqüents',
      faqHint: 'Edita les preguntes i respostes en cada idioma. Els canvis substitueixen les preguntes originals.',
      faqCa: 'Català', faqEs: 'Castellà',
      faqQ: 'Pregunta', faqA: 'Resposta',
      faqDel: '🗑 Eliminar', faqAdd: '+ Afegir pregunta', faqNew: 'Nova pregunta',
      rvTitle: 'Ressenyes de Google',
      rvHint: 'Copia aquí ressenyes reals de Google (autor, estrelles i text). La valoració global apareix al costat del botó de Google.',
      rvAvg: 'Valoració mitjana (ex: 4,6)', rvCount: 'Nombre de ressenyes (ex: 274)',
      rvAuthor: 'Autor', rvStars: 'Estrelles (1–5)',
      rvDate: 'Data (opcional, ex: Març 2026)', rvText: 'Text de la ressenya',
      rvDel: '🗑 Eliminar ressenya', rvAdd: '+ Afegir ressenya',
      spTitle: 'Patrocinadors',
      spHint: 'Afegeix els patrocinadors de la clínica amb el seu logo (imatge) o un vídeo de YouTube/Vimeo. La secció només apareix a la web quan hi ha com a mínim un patrocinador. Els títols de la secció s\'editen a la pestanya Textos (grup Patrocinadors).',
      spName: 'Nom', spLink: 'Enllaç web (opcional, https://...)',
      spType: 'Tipus de contingut', spTypeImg: 'Imatge / logo', spTypeVideo: 'Vídeo (YouTube, Vimeo o .mp4)',
      spVideoUrl: 'URL del vídeo',
      spImgUrl: 'URL de la imatge (o puja un arxiu a sota)',
      spUploaded: '(imatge pujada)',
      spUpload: 'Pujar imatge (màx. ~800 KB)',
      spTooBig: '⚠️ Imatge massa gran (màx. 800 KB). Comprimeix-la abans.',
      spLoaded: 'Imatge carregada. No oblidis Desar.',
      spDel: '🗑 Eliminar patrocinador', spAdd: '+ Afegir patrocinador',
      secTitle: 'Seguretat',
      secHint: 'El codi d\'accés es desa com a hash PBKDF2 (300.000 iteracions): mai apareix en clar ni al codi ni al navegador. Després de 5 intents fallits, el panell es bloqueja 5 minuts. Recomanat: usa una frase llarga (ex: "gat-gos-cantabria-2026") en lloc d\'un PIN curt.',
      secChange: 'Canviar codi d\'accés',
      secNew: 'Nou codi (mínim 10 caràcters, millor una frase)',
      secPlaceholder: 'Escriu el nou codi',
      secApply: 'Aplicar nou codi',
      secMin: 'Mínim 10 caràcters.',
      secDone: '✓ Codi actualitzat. Prem "Desar canvis" a dalt per fer-ho definitiu.',
      groups: {
        urgency: 'Barra d\'urgències', nav: 'Navegació', hero: 'Portada',
        trust: 'Blocs de confiança', services: 'Serveis', reviews: 'Opinions (textos)',
        team: 'Equip', faq: 'Preguntes (títols)', consult: 'Consulta',
        form: 'Formulari', gallery: 'Galeria', location: 'Ubicació',
        'final': 'CTA final', footer: 'Peu de pàgina', cookies: 'Cookies', sponsors: 'Patrocinadors (títols)'
      }
    },
    es: {
      locked: 'Panel bloqueado. Espera {m} min.',
      gateTitle: 'Panel privado',
      gateDesc: 'Introduce el código de acceso para editar la web.',
      gateCode: 'Código',
      gateEnter: 'Entrar',
      gateBack: '← Volver a la web',
      wrongOne: 'Código incorrecto — queda 1 intento.',
      wrongMany: 'Código incorrecto — quedan {n} intentos.',
      tooMany: 'Demasiados intentos. Panel bloqueado 5 minutos.',
      brand: '🐾 Panel — Clínica Veterinària Cantàbria',
      exit: '← Ver la web',
      save: '💾 Guardar cambios',
      saved: '✓ Cambios guardados',
      saveErr: '⚠️ No se pudo guardar (almacenamiento lleno).',
      tabTextos: '📝 Textos', tabFaq: '❓ FAQ', tabReviews: '⭐ Reseñas', tabSponsors: '🤝 Patrocinadores', tabSecurity: '🔒 Seguridad',
      txTitle: 'Textos de la web',
      txHint: 'Edita cualquier texto en catalán y castellano. Si dejas un campo vacío se usa el texto original. Pulsa <b>Guardar cambios</b> al acabar.',
      txNoDict: 'Error: diccionario de textos no disponible.',
      faqTitle: 'Preguntas frecuentes',
      faqHint: 'Edita las preguntas y respuestas en cada idioma. Los cambios sustituyen a las preguntas originales.',
      faqCa: 'Catalán', faqEs: 'Castellano',
      faqQ: 'Pregunta', faqA: 'Respuesta',
      faqDel: '🗑 Eliminar', faqAdd: '+ Añadir pregunta', faqNew: 'Nueva pregunta',
      rvTitle: 'Reseñas de Google',
      rvHint: 'Copia aquí reseñas reales de Google (autor, estrellas y texto). La valoración global aparece junto al botón de Google.',
      rvAvg: 'Valoración media (ej: 4,6)', rvCount: 'Número de reseñas (ej: 274)',
      rvAuthor: 'Autor', rvStars: 'Estrellas (1–5)',
      rvDate: 'Fecha (opcional, ej: Marzo 2026)', rvText: 'Texto de la reseña',
      rvDel: '🗑 Eliminar reseña', rvAdd: '+ Añadir reseña',
      spTitle: 'Patrocinadores',
      spHint: 'Añade los patrocinadores de la clínica con su logo (imagen) o un vídeo de YouTube/Vimeo. La sección solo aparece en la web cuando hay al menos un patrocinador. Los títulos de la sección se editan en la pestaña Textos (grupo Patrocinadores).',
      spName: 'Nombre', spLink: 'Enlace web (opcional, https://...)',
      spType: 'Tipo de contenido', spTypeImg: 'Imagen / logo', spTypeVideo: 'Vídeo (YouTube, Vimeo o .mp4)',
      spVideoUrl: 'URL del vídeo',
      spImgUrl: 'URL de la imagen (o sube un archivo abajo)',
      spUploaded: '(imagen subida)',
      spUpload: 'Subir imagen (máx. ~800 KB)',
      spTooBig: '⚠️ Imagen demasiado grande (máx. 800 KB). Comprímela antes.',
      spLoaded: 'Imagen cargada. No olvides Guardar.',
      spDel: '🗑 Eliminar patrocinador', spAdd: '+ Añadir patrocinador',
      secTitle: 'Seguridad',
      secHint: 'El código de acceso se guarda como hash PBKDF2 (300.000 iteraciones): nunca aparece en claro ni en el código ni en el navegador. Tras 5 intentos fallidos el panel se bloquea 5 minutos. Recomendado: usa una frase larga (ej: "gato-perro-cantabria-2026") en vez de un PIN corto.',
      secChange: 'Cambiar código de acceso',
      secNew: 'Nuevo código (mínimo 10 caracteres, mejor una frase)',
      secPlaceholder: 'Escribe el nuevo código',
      secApply: 'Aplicar nuevo código',
      secMin: 'Mínimo 10 caracteres.',
      secDone: '✓ Código actualizado. Pulsa "Guardar cambios" arriba para hacerlo definitivo.',
      groups: {
        urgency: 'Barra de urgencias', nav: 'Navegación', hero: 'Portada',
        trust: 'Bloques de confianza', services: 'Servicios', reviews: 'Opiniones (textos)',
        team: 'Equipo', faq: 'Preguntas (títulos)', consult: 'Consulta',
        form: 'Formulario', gallery: 'Galería', location: 'Ubicación',
        'final': 'CTA final', footer: 'Pie de página', cookies: 'Cookies', sponsors: 'Patrocinadores (títulos)'
      }
    }
  };

  function AT(key) {
    var d = ADM_T[currentLang()] || ADM_T.ca;
    return d[key] != null ? d[key] : (ADM_T.ca[key] != null ? ADM_T.ca[key] : key);
  }
  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ''; });
  }

  /* ============================================================
     SEGURIDAD
     ============================================================ */
  /* PBKDF2-SHA256 con 300.000 iteraciones: calcular el hash de un intento
     tarda un instante para un usuario real, pero hace que probar miles de
     combinaciones por fuerza bruta (fuera del bloqueo de la pantalla de
     acceso) sea muchísimo más lento que con un solo SHA-256. */
  function hashPin(p) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveBits'])
      .then(function (keyMaterial) {
        return crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt: new TextEncoder().encode(SALT), iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
          keyMaterial,
          256
        );
      })
      .then(function (bits) {
        return Array.prototype.map.call(new Uint8Array(bits), function (b) {
          return b.toString(16).padStart(2, '0');
        }).join('');
      });
  }

  /* El bloqueo se guarda en localStorage (no sessionStorage): así abrir una
     pestaña nueva o una ventana de incógnito en el mismo navegador no
     reinicia el contador de intentos fallidos. */
  function checkLock() {
    var until = parseInt(localStorage.getItem('cv_lock') || '0', 10);
    if (Date.now() < until) {
      var m = Math.ceil((until - Date.now()) / 60000);
      return fmt(AT('locked'), { m: m });
    }
    return null;
  }
  function recordFail() {
    var n = parseInt(localStorage.getItem('cv_fail') || '0', 10) + 1;
    localStorage.setItem('cv_fail', String(n));
    if (n >= 5) {
      localStorage.setItem('cv_lock', String(Date.now() + 5 * 60 * 1000));
      localStorage.removeItem('cv_fail');
      return 0;
    }
    return 5 - n;
  }
  function clearFail() {
    localStorage.removeItem('cv_fail');
    localStorage.removeItem('cv_lock');
  }

  /* ============================================================
     UTILIDADES
     ============================================================ */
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

  function toast(msg) {
    var t = document.getElementById('cv-toast');
    if (!t) {
      t = el('div', { id: 'cv-toast', 'class': 'cv-toast', role: 'status' });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove('is-visible'); }, 2800);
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
     PANEL DE ADMINISTRACIÓN
     ============================================================ */
  var unlocked = false;
  var overlay = null;
  var activeTab = 'textos';

  var TAB_IDS = ['textos', 'faq', 'reviews', 'sponsors', 'security'];
  function tabName(id) {
    return AT({ textos: 'tabTextos', faq: 'tabFaq', reviews: 'tabReviews', sponsors: 'tabSponsors', security: 'tabSecurity' }[id]);
  }

  function route() {
    if (location.hash === '#admin') openAdmin();
    else if (overlay) { overlay.remove(); overlay = null; document.body.classList.remove('no-scroll'); }
  }

  function openAdmin() {
    if (!overlay) {
      overlay = el('div', { id: 'cv-admin', 'class': 'cv-admin' });
      document.body.appendChild(overlay);
    }
    document.body.classList.add('no-scroll');
    if (unlocked) renderPanel(); else renderGate();
  }

  /* Cambia el idioma de la web Y del panel a la vez */
  function setPanelLang(lng) {
    if (window.__cvApplyI18n) window.__cvApplyI18n(lng);
    if (!overlay) return;
    if (unlocked) renderPanel(); else renderGate();
  }

  function langSwitchHtml(cls) {
    var lng = currentLang();
    return '<div class="cv-lang ' + (cls || '') + '" role="group" aria-label="Idioma">' +
      '<button data-cvlang="ca" class="' + (lng === 'ca' ? 'is-active' : '') + '">CA</button>' +
      '<button data-cvlang="es" class="' + (lng === 'es' ? 'is-active' : '') + '">ES</button>' +
    '</div>';
  }
  function bindLangSwitch() {
    overlay.querySelectorAll('[data-cvlang]').forEach(function (b) {
      b.addEventListener('click', function () { setPanelLang(b.dataset.cvlang); });
    });
  }

  /* ---------- pantalla de acceso ---------- */
  function renderGate() {
    var lockMsg = checkLock();
    overlay.innerHTML =
      '<div class="cv-gate"><div class="cv-gate-card">' +
      langSwitchHtml('cv-lang-gate') +
      '<div class="cv-gate-logo">🐾</div>' +
      '<h2>' + esc(AT('gateTitle')) + '</h2>' +
      '<p>' + esc(AT('gateDesc')) + '</p>' +
      '<input id="cv-pin" type="password" placeholder="' + esc(AT('gateCode')) + '" autocomplete="new-password"' + (lockMsg ? ' disabled' : '') + '>' +
      '<div class="cv-err" id="cv-err">' + (lockMsg ? esc(lockMsg) : '') + '</div>' +
      '<button class="cv-btn cv-btn-primary" id="cv-go"' + (lockMsg ? ' disabled' : '') + '>' + esc(AT('gateEnter')) + '</button>' +
      '<a class="cv-back" href="index.html">' + esc(AT('gateBack')) + '</a>' +
      '</div></div>';

    bindLangSwitch();

    if (lockMsg) return;
    var input = overlay.querySelector('#cv-pin');
    var btn = overlay.querySelector('#cv-go');

    function go() {
      var lockNow = checkLock();
      if (lockNow) { overlay.querySelector('#cv-err').textContent = lockNow; return; }
      btn.disabled = true;
      hashPin(input.value).then(function (h) {
        if (h === DATA.pin) {
          clearFail(); unlocked = true; renderPanel();
        } else {
          var left = recordFail();
          overlay.querySelector('#cv-err').textContent = left > 0
            ? (left === 1 ? AT('wrongOne') : fmt(AT('wrongMany'), { n: left }))
            : AT('tooMany');
          input.value = '';
          btn.disabled = false;
          if (left === 0) renderGate();
        }
      });
    }
    btn.addEventListener('click', go);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    input.focus();
  }

  /* ---------- panel ---------- */
  function renderPanel() {
    overlay.innerHTML =
      '<div class="cv-top">' +
        '<span class="cv-top-brand">' + esc(AT('brand')) + '</span>' +
        '<div class="cv-top-actions">' +
          langSwitchHtml('cv-lang-top') +
          '<button class="cv-btn cv-btn-ghost" id="cv-exit">' + esc(AT('exit')) + '</button>' +
          '<button class="cv-btn cv-btn-primary" id="cv-save">' + esc(AT('save')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="cv-shell">' +
        '<nav class="cv-tabs" id="cv-tabs">' +
          TAB_IDS.map(function (t) {
            return '<button data-tab="' + t + '" class="' + (t === activeTab ? 'is-active' : '') + '">' + esc(tabName(t)) + '</button>';
          }).join('') +
        '</nav>' +
        '<div class="cv-main" id="cv-main"></div>' +
      '</div>';

    bindLangSwitch();
    overlay.querySelector('#cv-exit').addEventListener('click', function () {
      location.href = 'index.html';
    });
    overlay.querySelector('#cv-save').addEventListener('click', function () {
      if (save()) {
        toast(AT('saved'));
        if (window.__cvApplyI18n) window.__cvApplyI18n(currentLang());
      } else {
        toast(AT('saveErr'));
      }
    });
    overlay.querySelectorAll('#cv-tabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        overlay.querySelectorAll('#cv-tabs button').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        activeTab = b.dataset.tab;
        renderTab(activeTab);
      });
    });
    renderTab(activeTab);
  }

  function main() { return overlay.querySelector('#cv-main'); }

  function fld(label, value, onInput, textarea) {
    var f = el('div', { 'class': 'cv-fld' });
    f.appendChild(el('label', null, esc(label)));
    var input = textarea ? el('textarea', { rows: '3' }) : el('input', { type: 'text' });
    input.value = value == null ? '' : value;
    input.addEventListener('input', function () { onInput(input.value); });
    f.appendChild(input);
    return f;
  }

  function renderTab(id) {
    var m = main();
    m.innerHTML = '';

    if (id === 'textos') {
      m.appendChild(el('h2', null, esc(AT('txTitle'))));
      m.appendChild(el('p', { 'class': 'cv-hint' }, AT('txHint')));

      var dict = window.__cvI18N;
      if (!dict) { m.appendChild(el('p', null, esc(AT('txNoDict')))); return; }

      var groupNames = AT('groups');
      var groups = {};
      Object.keys(dict.ca).forEach(function (key) {
        if (typeof dict.ca[key] !== 'string') return; /* saltar faq.items */
        var g = key.split('.')[0];
        (groups[g] = groups[g] || []).push(key);
      });

      Object.keys(groups).forEach(function (g) {
        var det = el('details', { 'class': 'cv-group' });
        det.appendChild(el('summary', null, esc(groupNames[g] || g)));
        groups[g].forEach(function (key) {
          var row = el('div', { 'class': 'cv-text-row' });
          row.appendChild(el('div', { 'class': 'cv-text-key' }, esc(key)));
          ['ca', 'es'].forEach(function (lng) {
            var defVal = dict[lng][key] || '';
            var ovVal = (DATA.textOv[lng] && DATA.textOv[lng][key]) || '';
            var isLong = defVal.length > 80;
            var f = fld(lng.toUpperCase(), ovVal || defVal, function (v) {
              if (v === '' || v === defVal) delete DATA.textOv[lng][key];
              else DATA.textOv[lng][key] = v;
            }, isLong);
            row.appendChild(f);
          });
          det.appendChild(row);
        });
        m.appendChild(det);
      });
    }

    if (id === 'faq') {
      m.appendChild(el('h2', null, esc(AT('faqTitle'))));
      m.appendChild(el('p', { 'class': 'cv-hint' }, esc(AT('faqHint'))));
      ['ca', 'es'].forEach(function (lng) {
        var box = el('div', { 'class': 'cv-card' });
        box.appendChild(el('h3', null, esc(lng === 'ca' ? AT('faqCa') : AT('faqEs'))));
        if (!Array.isArray(DATA.faqOv[lng])) {
          var defaults = (window.__cvI18N && window.__cvI18N[lng]['faq.items']) || [];
          DATA.faqOv[lng] = clone(defaults);
        }
        var items = DATA.faqOv[lng];
        function redraw() { renderTab('faq'); }
        items.forEach(function (item, i) {
          var row = el('div', { 'class': 'cv-item-row' });
          row.appendChild(fld(AT('faqQ'), item.q, function (v) { item.q = v; }));
          row.appendChild(fld(AT('faqA'), item.a, function (v) { item.a = v; }, true));
          var del = el('button', { 'class': 'cv-btn cv-btn-del' }, esc(AT('faqDel')));
          del.addEventListener('click', function () { items.splice(i, 1); redraw(); });
          row.appendChild(del);
          box.appendChild(row);
        });
        var add = el('button', { 'class': 'cv-btn cv-btn-add' }, esc(AT('faqAdd')));
        add.addEventListener('click', function () { items.push({ q: AT('faqNew'), a: '' }); redraw(); });
        box.appendChild(add);
        m.appendChild(box);
      });
    }

    if (id === 'reviews') {
      m.appendChild(el('h2', null, esc(AT('rvTitle'))));
      m.appendChild(el('p', { 'class': 'cv-hint' }, esc(AT('rvHint'))));

      var rt = el('div', { 'class': 'cv-card cv-rating-row' });
      rt.appendChild(fld(AT('rvAvg'), DATA.rating.avg, function (v) { DATA.rating.avg = v; }));
      rt.appendChild(fld(AT('rvCount'), DATA.rating.count, function (v) { DATA.rating.count = v; }));
      m.appendChild(rt);

      function redrawRv() { renderTab('reviews'); }
      DATA.reviews.forEach(function (r, i) {
        var box = el('div', { 'class': 'cv-card' });
        var row = el('div', { 'class': 'cv-grid2' });
        row.appendChild(fld(AT('rvAuthor'), r.author, function (v) { r.author = v; }));
        var starsFld = el('div', { 'class': 'cv-fld' });
        starsFld.appendChild(el('label', null, esc(AT('rvStars'))));
        var sel = el('select');
        for (var s = 5; s >= 1; s--) {
          var opt = el('option', { value: String(s) }, s + ' ★');
          if (s === (parseInt(r.stars, 10) || 5)) opt.selected = true;
          sel.appendChild(opt);
        }
        sel.addEventListener('change', function () { r.stars = parseInt(sel.value, 10); });
        starsFld.appendChild(sel);
        row.appendChild(starsFld);
        box.appendChild(row);
        box.appendChild(fld(AT('rvDate'), r.date, function (v) { r.date = v; }));
        box.appendChild(fld(AT('rvText'), r.text, function (v) { r.text = v; }, true));
        var del = el('button', { 'class': 'cv-btn cv-btn-del' }, esc(AT('rvDel')));
        del.addEventListener('click', function () { DATA.reviews.splice(i, 1); redrawRv(); });
        box.appendChild(del);
        m.appendChild(box);
      });
      var addRv = el('button', { 'class': 'cv-btn cv-btn-add' }, esc(AT('rvAdd')));
      addRv.addEventListener('click', function () {
        DATA.reviews.push({ author: '', stars: 5, date: '', text: '' });
        redrawRv();
      });
      m.appendChild(addRv);
    }

    if (id === 'sponsors') {
      m.appendChild(el('h2', null, esc(AT('spTitle'))));
      m.appendChild(el('p', { 'class': 'cv-hint' }, esc(AT('spHint'))));

      function redrawSp() { renderTab('sponsors'); }
      DATA.sponsors.forEach(function (s, i) {
        var box = el('div', { 'class': 'cv-card' });
        var row = el('div', { 'class': 'cv-grid2' });
        row.appendChild(fld(AT('spName'), s.name, function (v) { s.name = v; }));
        row.appendChild(fld(AT('spLink'), s.link, function (v) { s.link = v; }));
        box.appendChild(row);

        var typeFld = el('div', { 'class': 'cv-fld' });
        typeFld.appendChild(el('label', null, esc(AT('spType'))));
        var sel = el('select');
        sel.appendChild(el('option', { value: 'image' }, esc(AT('spTypeImg'))));
        sel.appendChild(el('option', { value: 'video' }, esc(AT('spTypeVideo'))));
        sel.value = s.type === 'video' ? 'video' : 'image';
        sel.addEventListener('change', function () { s.type = sel.value; redrawSp(); });
        typeFld.appendChild(sel);
        box.appendChild(typeFld);

        if (s.type === 'video') {
          box.appendChild(fld(AT('spVideoUrl'), s.video, function (v) { s.video = v.trim(); }));
        } else {
          var isUploaded = s.img && s.img.slice(0, 10) === 'data:image';
          box.appendChild(fld(AT('spImgUrl'), isUploaded ? AT('spUploaded') : s.img, function (v) {
            if (v !== AT('spUploaded')) s.img = v.trim();
          }));
          var up = el('div', { 'class': 'cv-fld' });
          up.appendChild(el('label', null, esc(AT('spUpload'))));
          var file = el('input', { type: 'file', accept: 'image/*' });
          file.addEventListener('change', function () {
            var f = file.files && file.files[0];
            if (!f) return;
            if (f.size > 800 * 1024) { toast(AT('spTooBig')); return; }
            var reader = new FileReader();
            reader.onload = function () { s.img = reader.result; toast(AT('spLoaded')); redrawSp(); };
            reader.readAsDataURL(f);
          });
          up.appendChild(file);
          if (s.img) {
            up.appendChild(el('img', { src: s.img, alt: '', 'class': 'cv-img-prev' }));
          }
          box.appendChild(up);
        }

        var del = el('button', { 'class': 'cv-btn cv-btn-del' }, esc(AT('spDel')));
        del.addEventListener('click', function () { DATA.sponsors.splice(i, 1); redrawSp(); });
        box.appendChild(del);
        m.appendChild(box);
      });

      var addSp = el('button', { 'class': 'cv-btn cv-btn-add' }, esc(AT('spAdd')));
      addSp.addEventListener('click', function () {
        DATA.sponsors.push({ name: '', link: '', type: 'image', img: '', video: '' });
        redrawSp();
      });
      m.appendChild(addSp);
    }

    if (id === 'security') {
      m.appendChild(el('h2', null, esc(AT('secTitle'))));
      m.appendChild(el('p', { 'class': 'cv-hint' }, esc(AT('secHint'))));

      var box = el('div', { 'class': 'cv-card' });
      box.appendChild(el('h3', null, esc(AT('secChange'))));
      var f = el('div', { 'class': 'cv-fld' });
      f.appendChild(el('label', null, esc(AT('secNew'))));
      var input = el('input', { type: 'password', autocomplete: 'new-password', placeholder: AT('secPlaceholder') });
      f.appendChild(input);
      box.appendChild(f);
      var status = el('p', { 'class': 'cv-hint' }, '');
      var btn = el('button', { 'class': 'cv-btn cv-btn-primary' }, esc(AT('secApply')));
      btn.addEventListener('click', function () {
        var v = input.value.trim();
        if (v.length < 10) { status.textContent = AT('secMin'); return; }
        btn.disabled = true;
        hashPin(v).then(function (h) {
          DATA.pin = h;
          input.value = '';
          btn.disabled = false;
          status.textContent = AT('secDone');
        });
      });
      box.appendChild(btn);
      box.appendChild(status);
      m.appendChild(box);
    }
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    /* script.js carga antes que admin.js: re-aplicamos i18n para que los
       overrides del panel y el render de reseñas/patrocinadores se apliquen */
    if (window.__cvApplyI18n) {
      window.__cvApplyI18n(currentLang());
    } else {
      renderPublicReviews(currentLang());
      renderSponsors();
    }
    window.addEventListener('hashchange', route);
    route();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
