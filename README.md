# DataForge Consulting — Website

A React + Vite marketing site for a data consulting business: Home, About, Services, Case Studies, FAQ, and a Contact page with an EmailJS-powered form and a floating WhatsApp button.

## Stack

- **React 19 + Vite** — app shell and dev/build tooling
- **React Router** — client-side routing (`Home`, `About`, `Services`, `Case Studies`, `FAQ`, `Contact`, `404`)
- **Tailwind CSS v4** — styling (dark navy / cyan theme)
- **EmailJS** (`@emailjs/browser`) — sends contact-form messages straight from the browser, no backend needed
- **react-helmet-async** — per-page `<title>`/meta tags + JSON-LD structured data for SEO

## Project structure

```
src/
  config/site.js       # all business content lives here: name, email, services, FAQs, testimonials, case studies
  components/          # Navbar, Footer, WhatsAppButton, SEO, Layout, Icons
  pages/                # Home, About, Services, CaseStudies, FAQ, Contact, NotFound
public/
  robots.txt, sitemap.xml, favicon.svg, og-image.svg
```

To rebrand or edit copy, start with **`src/config/site.js`** — nearly all business-specific text (name, tagline, services, testimonials, FAQs, case studies, contact info) is centralized there.

## Running locally

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Other scripts:

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Setting up EmailJS (required for the contact form to send email)

The contact form is wired to EmailJS but needs your own account credentials — it will show a warning banner until configured.

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. **Email Services** → add a service (e.g. connect Gmail) → copy the **Service ID**.
3. **Email Templates** → create a template. Use template variables matching the form field `name` attributes used in [Contact.jsx](src/pages/Contact.jsx): `{{name}}`, `{{email}}`, `{{company}}`, `{{message}}`. Set the template's "To email" to the address that should receive inquiries.
4. **Account → General** → copy your **Public Key**.
5. In the project root, copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

6. Fill in the three values:

   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

7. Restart `npm run dev` (Vite only reads `.env` on startup).

`.env` is git-ignored, so real keys never get committed. EmailJS public keys are meant to be used client-side; just enable EmailJS's built-in reCAPTCHA or domain allowlist in the dashboard once you deploy, to prevent abuse.

## WhatsApp button

The floating WhatsApp button and all "Message on WhatsApp" links use a `wa.me` deep link pointing at `+1 (201) 776-1251`, configured in `src/config/site.js` (`whatsappNumber`). It opens a pre-filled chat in the WhatsApp app or web.whatsapp.com — no API keys required.

## Before going live — things to personalize

- **Founder name/photo**: `src/config/site.js` currently uses a placeholder name (`Alex Morgan`) — update `founder`, `founderTitle`, and consider adding a real headshot in `About.jsx`.
- **Domain**: `index.html`, `SEO.jsx`, `robots.txt`, and `sitemap.xml` reference `https://www.dataforgeconsulting.com` — replace with the real domain once purchased.
- **og-image.svg**: swap `public/og-image.svg` for a real exported PNG/JPG (1200×630) — some platforms (e.g. LinkedIn) don't render SVG previews reliably.
- **Testimonials & case studies**: currently illustrative placeholders — swap in real client results once available.
- **Social links**: `site.social.linkedin` / `site.social.github` are placeholders.

## Deploying

Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages):

```bash
npm run build
```

Deploy the generated `dist/` folder. Remember to set the same `VITE_EMAILJS_*` environment variables in your host's dashboard (Vite bakes them in at build time).
