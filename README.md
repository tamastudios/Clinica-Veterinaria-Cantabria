# Clínica Veterinària Cantàbria — Landing Page

Professional, responsive, bilingual (Catalan/Spanish) landing page for the
veterinary clinic located at C/ Josep Miret 15, Barcelona.

Built with **vanilla HTML5 + CSS3 + JavaScript** — no build step, no framework,
no heavy dependencies. Drop into any static host and it works.

---

## 📁 File structure

```
cantabria/
├── index.html       # Main landing page (all 14 sections)
├── legal.html       # Aviso legal · Privacidad · Cookies · Términos
├── styles.css       # All styles, design tokens, responsive rules
├── script.js        # i18n, gallery, FAQ, form, cookies, reviews API stub
├── README.md        # This file
├── assets/          # (optional) Icons, SVGs
└── images/          # All site imagery — see "Images" section below
```

---

## 🚀 Deployment

Choose any static host. **Netlify** and **Vercel** are recommended (free, HTTPS
auto, instant deploys). The site works equally well on Hostinger, GitHub Pages,
Cloudflare Pages, or any traditional Apache/Nginx server.

### Netlify (drag & drop)
1. Go to <https://app.netlify.com/drop>
2. Drag the entire `cantabria/` folder onto the page
3. Done. You get a `*.netlify.app` URL.
4. Connect your custom domain in **Site settings → Domain management**.

### Vercel
1. Push the project to a GitHub repository.
2. <https://vercel.com> → **Import Project** → pick the repo.
3. Framework preset: **Other** (no build command needed).
4. Output directory: `./`
5. Deploy.

### Hostinger / cPanel / FTP
1. Open File Manager (or FTP client like FileZilla).
2. Upload the contents of `cantabria/` into `public_html/`.
3. Make sure the domain is pointing to that directory.

### Local preview
```bash
cd cantabria
python3 -m http.server 8000
# Open http://localhost:8000
```

---

## ✉️ Form configuration (CRITICAL)

The form must deliver every submission to **nil.tanya1@gmail.com**.
The site is pre-wired for **Formspree** (easiest, free tier covers a vet clinic
volume). Pick one path:

### Option A — Formspree (recommended, 5 minutes)

1. Sign up at <https://formspree.io> using `nil.tanya1@gmail.com`.
2. Create a new form. Formspree gives you an endpoint like:
   `https://formspree.io/f/xkgjabcd`
3. Open `index.html`, find:
   ```html
   <form ... action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   Replace `YOUR_FORM_ID` with the ID Formspree gave you (e.g. `xkgjabcd`).
4. Test the form. First submission requires email confirmation from Formspree.

Formspree free plan: 50 submissions/month. Upgrade if needed.

#### Anti-spam: hCaptcha (free, no backend)

The form already includes a honeypot field, plus an hCaptcha widget for
stronger spam protection:

1. Sign up at <https://www.hcaptcha.com/> and create a "site" with your
   final domain.
2. In `index.html` and `admin.html`, find:
   ```html
   <div class="h-captcha" data-sitekey="YOUR_HCAPTCHA_SITE_KEY"></div>
   ```
   Replace `YOUR_HCAPTCHA_SITE_KEY` with your real **Site key**.
3. In your Formspree dashboard, open the form's settings → enable the
   hCaptcha integration and paste your hCaptcha **Secret key** there
   (never put the secret key in the website's code).

### Option B — Netlify Forms (if deploying on Netlify)

Already supported in markup. Edit `index.html` and on the `<form>` tag add:
```html
<form ... netlify name="consulta" data-netlify="true" netlify-honeypot="website">
```
Then in the Netlify dashboard → **Forms** → set notification email to
`nil.tanya1@gmail.com`.

### Option C — EmailJS (no backend, uses Gmail directly)

1. Create account at <https://www.emailjs.com>.
2. Connect Gmail service (`nil.tanya1@gmail.com`).
3. Create an email template with these variables:
   `{{name}}, {{phone}}, {{email}}, {{pet_name}}, {{pet_type}}, {{reason}}, {{message}}`.
4. In `script.js`, replace the `fetch()` call inside `submitForm()` with:
   ```js
   await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', formData, 'PUBLIC_KEY');
   ```
5. Add the EmailJS SDK in `index.html` before `script.js`:
   ```html
   <script src="https://cdn.emailjs.com/dist/email.min.js"></script>
   ```

⚠️ EmailJS public keys are visible in the frontend. Set a **domain restriction**
in the EmailJS dashboard to avoid abuse.

### Option D — Node.js backend with Nodemailer

If you prefer your own backend, create a simple Express endpoint:

```js
// server.js
import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASS }
});

app.post('/api/consulta', async (req, res) => {
  const { name, phone, email, pet_name, pet_type, reason, message, website } = req.body;
  if (website) return res.status(200).json({ ok: true }); // honeypot caught

  await transporter.sendMail({
    from: `"Web Cantàbria" <${process.env.GMAIL_USER}>`,
    to: 'nil.tanya1@gmail.com',
    replyTo: email,
    subject: `Nova consulta web — ${name}`,
    text: `Nom: ${name}\nTel: ${phone}\nEmail: ${email}\nMascota: ${pet_name} (${pet_type})\nMotiu: ${reason}\n\n${message}`
  });

  res.json({ ok: true });
});

app.listen(3000);
```

Then in `script.js`, point the form `action` (or `fetch` URL) to
`https://your-api.example.com/api/consulta`.

Use a Gmail **app password**, not your real password:
<https://myaccount.google.com/apppasswords>

### Option E — PHP with PHPMailer

Classic shared-hosting solution. Create `send.php`:

```php
<?php
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';
require 'PHPMailer/src/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') exit;
if (!empty($_POST['website'])) { echo json_encode(['ok'=>true]); exit; }

$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host = 'smtp.gmail.com';
$mail->SMTPAuth = true;
$mail->Username = 'YOUR_GMAIL@gmail.com';
$mail->Password = 'YOUR_APP_PASSWORD';
$mail->SMTPSecure = 'tls';
$mail->Port = 587;
$mail->setFrom('YOUR_GMAIL@gmail.com', 'Web Cantàbria');
$mail->addAddress('nil.tanya1@gmail.com');
$mail->addReplyTo($_POST['email']);
$mail->Subject = 'Nova consulta web — ' . $_POST['name'];
$mail->Body = "Nom: {$_POST['name']}\nTel: {$_POST['phone']}\n...";
$mail->send();
echo json_encode(['ok'=>true]);
```

Point the form action to `/send.php`.

---

## ⭐ Google Reviews (real, not fake)

The site is **deliberately prepared to show only real reviews** via Google
Places API. Until configured, a polite placeholder is displayed.

### Step 1 — Get the Place ID
1. Open <https://developers.google.com/maps/documentation/places/web-service/place-id>
2. Search for "Clínica Veterinària Cantàbria, Barcelona".
3. Copy the Place ID (looks like `ChIJN1t_tDeuEmsRUsoyG83frY4`).

### Step 2 — Create an API key
1. Go to <https://console.cloud.google.com/>.
2. Create a project (or use existing).
3. Enable **Places API**.
4. Create an API key.
5. **IMPORTANT — restrict the key**:
   - Application restriction: **HTTP referrers**.
   - Allowed referrers: your domain (e.g. `https://clinicaveterinariacantabria.cat/*`).
   - API restrictions: Places API only.

### Step 3 — Connect in `script.js`
Find these constants at the top of `script.js`:
```js
const GOOGLE_PLACES_API_KEY = '';   // ← paste API key here
const GOOGLE_PLACE_ID = '';         // ← paste Place ID here
```
Fill them in, save, deploy. Reviews will load automatically.

### What if reviews can't be loaded?
The placeholder stays. **Never invent reviews.** If for any reason the API is
unavailable, the visitor sees: _"Les opinions es carregaran directament des de
Google."_ + a button to visit the Google profile.

---

## 🖼 Images

The site references the following files inside `/images/`. Replace them with
the clinic's real photos (recommended: 1600px wide, WebP or compressed JPEG).

| File | Used for | Recommended size |
|---|---|---|
| `hero-veterinaria.jpg` | Hero image (right column) | 1600×1200 |
| `equip-1.jpg`, `equip-2.jpg` | Team section (2 vets) | 800×800 |
| `clinica-1.jpg` … `clinica-8.jpg` | Gallery carousel (8 photos, 4 slides × 2) | 1200×900 |
| `og-image.jpg` | Open Graph / social media preview | 1200×630 |

**Behaviour when an image is missing:** the site automatically replaces it with
an elegant gradient placeholder, so layout never breaks during development.

**Compression tips:**
- Use <https://squoosh.app> or `cwebp` to convert to WebP.
- Aim for <200 KB per image for hero/team, <150 KB for gallery thumbnails.

**Copyright:** only upload photos the clinic owns or has clear rights to.
Never use unlicensed stock photos.

---

## 🌐 Language switcher

Catalan is the default. The `CA | ES` button in the header swaps every visible
text instantly (no page reload). The chosen language is saved in
`localStorage` under the key `cantabria-lang` and respected on revisit.

The dictionary lives in `script.js` inside the `I18N` object. To add a new
string:
1. Add the key + Catalan + Spanish translations to the object.
2. Add `data-i18n="your.key"` to the HTML element.

---

## 🍪 Cookies

Three categories handled by the banner:

- **Necessary** (always on): `cantabria-lang`, `cantabria-cookies` — preferences only.
- **Functional** (opt-in): loads the Google Maps iframe.
- **Analytics** (opt-in, future use): placeholder, currently inert.

The Google Maps iframe is **not loaded until the user accepts functional
cookies**. Until then, a placeholder + "Obrir a Google Maps" external link is shown.

Consent is stored in `localStorage` under `cantabria-cookies`.

---

## ⚖️ Legal texts

`legal.html` contains drafts for:
- Avís legal (Aviso legal)
- Política de privacitat (Privacidad)
- Política de cookies
- Termes i condicions (Términos)

**⚠️ MUST be reviewed by a qualified lawyer before going live.** Missing data
that needs to be filled in:
- CIF/NIF of the business
- Veterinary college registration number(s)
- Trade register data if applicable
- Any data processor contracts (Formspree, hosting, etc.)

Search for `[Pendent de completar]` / `[Pendiente de completar]` in
`legal.html` to find every spot needing real data.

---

## 🔍 SEO

Already configured:
- `<title>` and meta description in Catalan
- Open Graph + Twitter Card tags
- Schema.org JSON-LD with `VeterinaryCare` type, address, phone, opening hours
- Canonical URL (update to the real domain before publishing)
- Single H1, semantic H2s, alt attributes on images
- `lang="ca"` attribute (changes to `es` when user switches)

**Before going live, edit `index.html`:**
- Replace `https://clinicaveterinariacantabria.cat/` with the real domain
  (canonical, OG URL, JSON-LD `url`).
- Verify the postal code in the JSON-LD (currently `08014`).
- Update `og-image.jpg` to a real branded image (1200×630).

After publishing, submit the sitemap or homepage URL to:
- <https://search.google.com/search-console>
- Verify the Google Business Profile is claimed and matches NAP (Name, Address, Phone).

---

## ♿ Accessibility

- Single `<h1>`, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).
- All form inputs have associated `<label>` elements.
- Icon-only buttons have `aria-label`.
- FAQ accordion uses `aria-expanded`.
- Gallery has keyboard arrows + visible focus.
- Colors meet WCAG AA contrast.
- `prefers-reduced-motion` respected (animations disabled).
- Tap targets ≥ 44×44 px.

---

## ⚡ Performance checklist

- [x] Mobile-first CSS
- [x] Google Fonts loaded with `preconnect`
- [x] `loading="lazy"` on non-critical images
- [x] `width` + `height` on images to prevent CLS
- [x] No external JS frameworks
- [x] CSS and JS in single files (HTTP/2 friendly, minimal requests)

For a final production push:
1. Minify `styles.css` and `script.js` (e.g. <https://www.toptal.com/developers/cssminifier>).
2. Convert images to WebP.
3. Enable Brotli/Gzip on the server (Netlify/Vercel do this automatically).
4. Run Lighthouse and aim for ≥ 95 in all four categories.

---

## 🛠 Final checklist before going live

- [ ] Replace `YOUR_FORM_ID` in `index.html` **and** `admin.html` with the real Formspree ID
- [ ] Replace `YOUR_HCAPTCHA_SITE_KEY` in `index.html` **and** `admin.html`, and add the secret key in Formspree
- [ ] Test the form end-to-end (real submission → email arrives at nil.tanya1@gmail.com)
- [ ] Fill `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` in `script.js`
- [ ] Restrict the API key by HTTP referrer
- [ ] Upload all images to `/images/`
- [ ] Replace placeholder URL `clinicaveterinariacantabria.cat` with the real domain
- [ ] Change the admin panel access code in `admin.html` (use a long passphrase, min. 10 characters)
- [ ] Have a lawyer review `legal.html` and fill in CIF/NIF, colegiación number
- [ ] Set up HTTPS (free on Netlify/Vercel; Let's Encrypt elsewhere)
- [ ] Test on real iPhone, real Android, desktop, tablet
- [ ] Submit to Google Search Console
- [ ] Verify Google Business Profile data matches the website
- [ ] Test the cookie banner on a fresh browser (incognito mode)

---

## 📞 Contact info on the site

| Item | Value |
|---|---|
| Phone | 933 133 267 |
| Emergencies (telephone-only) | 609 312 970 |
| Clinic email | clinica.veterinaria.cantabria@gmail.com |
| Form delivers to | nil.tanya1@gmail.com |
| Address | C/ Josep Miret 15, Barcelona |
| Hours | Mon–Fri 10:00–14:00, 16:30–20:30 · Sat 10:00–14:00 · Sun closed |

---

Built with care. Questions? Open an issue or contact the developer.

---

## 🔐 Panel de administración (añadido)

Accede entrando directamente en `admin.html` (ej: `https://tudominio.cat/admin.html`).
El panel ya no vive dentro de `index.html`: así, los visitantes normales de
la web nunca descargan el código que verifica el código de acceso.

**Código de acceso por defecto: `cantabria`** — cámbialo desde la pestaña
Seguridad la primera vez que entres, por una **frase larga** (mínimo 10
caracteres, ej: `gato-perro-cantabria-2026`) en vez de un PIN corto.

### Qué se puede editar

| Pestaña | Contenido |
|---|---|
| 📝 Textos | Cualquier texto de la web, en catalán y castellano |
| ❓ FAQ | Preguntas y respuestas en ambos idiomas (añadir/editar/eliminar) |
| ⭐ Reseñas | Reseñas de Google (autor, estrellas, fecha, texto) + valoración media |
| 🤝 Patrocinadores | Tarjetas con logo (imagen subida o URL) o vídeo (YouTube/Vimeo/mp4) y enlace |
| 🔒 Seguridad | Cambiar el código de acceso |

La sección de patrocinadores solo aparece en la web cuando hay al menos uno.

### Seguridad implementada

- El panel vive en una página separada (`admin.html`), no enlazada desde el
  menú y excluida de buscadores (`robots.txt` + `noindex`). El código de
  verificación del PIN (`admin.js`) solo se descarga ahí, nunca en la web
  pública (`index.html` usa `content-render.js`, que no contiene nada
  relacionado con el código de acceso).
- El código de acceso se guarda como **hash PBKDF2-SHA256 con 300.000
  iteraciones** — nunca aparece en claro ni en el código fuente ni en
  localStorage. Esto hace que probar combinaciones por fuerza bruta fuera
  de la pantalla de acceso sea mucho más lento que con un hash simple.
- **Bloqueo anti fuerza bruta**: 5 intentos fallidos → panel bloqueado 5
  minutos (persistente en `localStorage`, no se reinicia al abrir una
  pestaña nueva).
- Todo el contenido editado se renderiza **escapado** (sin riesgo de inyección
  HTML/XSS desde el panel).
- Los vídeos de patrocinadores solo aceptan YouTube (dominio *nocookie*),
  Vimeo o archivos `.mp4` servidos por HTTPS.
- Los enlaces externos llevan `rel="noopener nofollow"`.
- **Importante**: como es una web sin servidor propio, esto reduce mucho el
  riesgo pero no lo elimina del todo — una persona con conocimientos técnicos
  podría llegar a inspeccionar el código de `admin.js`. No uses el panel para
  guardar nada realmente sensible (datos de pacientes, pagos, etc.), solo
  contenido público editable (textos, FAQ, reseñas, patrocinadores).
- El formulario de contacto incluye **hCaptcha** (ver sección de Formspree
  más abajo) además del honeypot, para frenar el spam automatizado.
- La web incluye una cabecera `Content-Security-Policy` que limita desde
  dónde se pueden cargar scripts, estilos, fuentes e iframes, y a dónde se
  puede enviar el formulario.

### Persistencia

Los cambios se guardan en `localStorage` del navegador donde se editan.
Para que los cambios sean visibles para **todos** los visitantes hay que
hacerlos desde el navegador del servidor de publicación... es decir: en un
hosting estático los cambios del panel son locales a cada navegador.
Opciones para producción:

1. Editar los textos por defecto directamente en `script.js` (I18N) y los
   valores de reseñas/patrocinadores en **`content-render.js`** (este es el
   que se usa en la web pública — edítalo también en `admin.js` si quieres
   que coincida con lo que verás dentro del panel) y volver a desplegar.
2. Conectar una pequeña API o un servicio tipo JSONBin para sincronizar
   (igual que la plantilla TOT PIZZA — pedidlo y se integra).

### Reseñas reales incluidas

La web se entrega con la valoración real de Google (4,6 / 5 · 274 reseñas) y
3 reseñas reales de clientes (Noelia Lorite González, María del Carmen Del
Águila y Santiago Moreno). Se pueden ampliar o sustituir desde el panel.
