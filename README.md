# Dev Stack — Portfolio

A premium, animated personal portfolio for **Dev Stack** — Muhammad Moosa & Muhammad Shayan. Backend-leaning web developers and AI enthusiasts based in Karachi, Pakistan.

> Built with Vite + React, Tailwind CSS, Framer Motion, and Lenis. Designed to feel like a product website, not a student portfolio.

---

## Quick start

```bash
# 1. Install
npm install

# 2. Configure email (see EmailJS section below)
cp .env.example .env

# 3. Run the dev server
npm run dev

# 4. Production build
npm run build
npm run preview
```

The dev server runs on `http://localhost:5173` by default.

---

## Project structure

```
src/
├── components/
│   ├── layout/      Navbar, Footer
│   ├── sections/    Hero, About, Skills, Projects, Education, Focus, Contact
│   ├── ui/          GlowCard, PrimaryButton, GhostButton, ProfileAvatar, SectionHeading
│   └── effects/     GradientOrb, ScrollReveal
├── data/
│   └── content.js   ← Edit ALL copy here (single source of truth)
├── hooks/
│   ├── useScrollSpy.js
│   └── useReducedMotion.js
├── lib/
│   └── emailjs.js
├── App.jsx
├── main.jsx
└── index.css
```

To update names, links, skills, or projects — edit `src/data/content.js`. No component edits required.

---

## EmailJS setup (contact form)

The contact form uses [EmailJS](https://www.emailjs.com/) — a free service that lets you send emails directly from the browser, no backend required.

### 1. Create an account
Sign up at https://www.emailjs.com/ (free tier is 200 emails/month).

### 2. Add an email service
- Go to **Email Services** → **Add New Service**
- Pick Gmail / Outlook / etc. and connect your account
- Copy the **Service ID**

### 3. Create a template
- Go to **Email Templates** → **Create New Template**
- Set the **To** field to one of:
  - `marketing.moosa10@gmail.com`
  - `shayankareem000@gmail.com`
  - (or both, comma-separated)
- Use these variables in the template body:
  - `{{from_name}}`
  - `{{from_email}}`
  - `{{message}}`
- Copy the **Template ID**

### 4. Get your public key
- Go to **Account** → **Public Key**

### 5. Add to `.env`
```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

The form will validate and send on submit. If env vars are missing, users will see a clear error.

---

## Customizing the site

| To change… | Edit this file |
|---|---|
| Names, tagline, copy | `src/data/content.js` |
| Colors / theme | `tailwind.config.js` |
| Animations | `src/index.css` + Framer Motion in each section |
| Social links | `src/data/content.js` → `contact.socials` |
| Project screenshots | `src/data/content.js` → `projects[].screenshot` (uses `api.microlink.io`) |
| Page `<head>` / SEO | `index.html` |

### Replacing the QuickCart screenshot
The QuickCart project card auto-fetches a screenshot via `api.microlink.io`. If you'd rather use a static image:
1. Drop a PNG/WebP at `public/projects/quickcart.png`
2. In `src/components/sections/Projects.jsx`, swap the `microlinkUrl()` `<img>` for your static asset.

### Replacing the Open Graph image
Drop a 1200×630 image at `public/og-image.png`.

---

## Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```
The included `vercel.json` handles SPA rewrites automatically.

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --build --prod
```
Build command: `npm run build`  •  Publish directory: `dist`

Don't forget to add the three `VITE_EMAILJS_*` environment variables in your hosting provider's dashboard.

---

## Tech stack

- **Vite + React 18** — fast dev, small bundles
- **Tailwind CSS v3** — utility-first dark UI
- **Framer Motion** — performant scroll/entrance animations
- **Lenis** — buttery smooth scroll
- **lucide-react** — clean icons
- **@emailjs/browser** — contact form, no backend needed
- **api.microlink.io** — live project screenshot for QuickCart
- **react-helmet-async** — SEO `<head>` control

---

## Accessibility & performance

- Respects `prefers-reduced-motion` (all animations gracefully disable)
- All animations use `transform`/`opacity` only (GPU-accelerated, no layout thrash)
- Below-the-fold images are `loading="lazy"`
- Semantic HTML, ARIA labels, focus-visible rings
- Mobile-first responsive — tested down to 360px

---

## License

MIT — use it as a template if it helps you ship your own portfolio.
