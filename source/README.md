# Malhar Fasclo & Co. — website (malharfasclo.in)

React, TypeScript, Vite, Tailwind CSS and Framer Motion. Every page is pre-built as real HTML, so no server is needed.

## Run

    npm ci
    npm run dev        # local preview while editing
    npm run build      # type check + production site in dist/

Node 20.19+ or 22.12+ is required.

## Put it online

- **cPanel / Hostinger / any shared hosting:** upload the *contents* of `dist/` into `public_html` (include the hidden `.htaccess`). A ready-built copy is supplied separately, so you do not need Node for this.
- **GitHub Pages:** copy the contents of `dist/` to the top level of the repo and deploy from the `main` branch.
- **Netlify / Vercel:** import the repo. Settings are in `netlify.toml` and `vercel.json`. Then add the domain.

## Before launch

1. Add your email and social links in `src/data/business.ts`.
2. Confirm `+91 70308 27708` is registered on WhatsApp.
3. Replace the illustrations in `public/images` with photos of your actual products (same file names).
4. Fill in kit `contents` and `age` in `src/data/products.ts` only with verified information.
5. Review the draft Vision, Mission and About wording in `src/pages/About.tsx`, and the "Why choose us" lines in `src/pages/Home.tsx`.
6. Check local rules for selling children's toys and art materials (in India, BIS certification applies to toys) before publishing safety or age claims.

## Change the catalogue

Everything is in `src/data/products.ts`. Add a colour by adding a `variants` entry and its images; add a design by adding a `products` entry. A new category also needs its id in `CategoryId` and an entry in `src/data/seo.ts`.

## Contact form

By default the form validates, then opens WhatsApp with the message filled in; the visitor presses send. To collect submissions directly, copy `.env.example` to `.env`, set `VITE_FORM_ENDPOINT` to a form service URL and rebuild.

## Later: e-commerce

Product data is already separated from the screens. Add `price`, `sku` and `stock` to `Product`/`Variant`, then add a cart and a payment gateway with a backend. No checkout buttons are included until they work.
