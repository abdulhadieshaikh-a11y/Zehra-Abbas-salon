# Zehra Abbas — Salon Website

A landing page for Zehra Abbas Salon (Makeup · Hair · Spa), built with
Next.js 14 (App Router), Tailwind CSS and Framer Motion.

## What's inside

- **Hero** — full-screen intro with animated gold "brush stroke" signature,
  tagline, city list (Karachi · Lahore · Dubai) and rating.
- **Loved For** — a scrolling ticker of the service tags clients mention
  most in reviews (bridal makeup, keratin, balayage, waxing, etc.) with
  their real mention counts.
- **Services** — the salon's core service menu as cards.
- **About** — accessibility, women-owned, amenities and payment info.
- **Reviews** — a set of real client testimonials.
- **Locations** — full detail for the Karachi (P.E.C.H.S.) branch, plus
  "opening soon" cards for Lahore and Dubai.
- **CTA + Footer** — call / WhatsApp booking, floating WhatsApp button.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Editing content

- Business info (address, phone, hours): `components/Locations.jsx` and
  `components/Footer.jsx`.
- Services menu: `components/Services.jsx`.
- Review-tag counts: `components/LovedFor.jsx`.
- Testimonials: `components/Reviews.jsx`.
- Colours / fonts: `tailwind.config.js` and `app/globals.css`.

## Deploying

This is a standard Next.js app — it deploys as-is to Vercel, Netlify, or
any Node hosting. Run `npm run build` then `npm run start`, or connect the
repo to Vercel for zero-config deploys.
