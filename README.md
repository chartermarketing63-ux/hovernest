# Hovernest website

Next.js 15 (App Router) + three.js. Deployed on Vercel.

## Run locally
```bash
npm install
npm run dev
```

## Things you can change without touching layout
All in `lib/site.ts` (and old-site content in `lib/content.ts`):
- **Razorpay link**: set `NEXT_PUBLIC_RAZORPAY_URL` in Vercel env vars (or paste into `RAZORPAY_URL`). Every "Enroll / Apply Now" button uses it.
- **Internship video**: drop an MP4 in `public/video/` and set `NEXT_PUBLIC_INTERNSHIP_VIDEO=/video/your-file.mp4` (YouTube/Vimeo/Loom embed URLs also work).
- Contact email, phone, socials, internship tracks, price, prize.

## 3D drone
`lib/drone.ts` builds a procedural model matching the reference render. When real CAD (STEP/OBJ/FBX) is available,
export a Draco-compressed GLB to `public/models/drone.glb` and swap it in `lib/scene.ts`.
Mobile, reduced-motion, Save-Data and slow (2G/3G) connections get the still image `public/img/drone-still.*`.

## Optional tracking (for ads)
Set in Vercel env vars: `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GA_ID`. Enroll clicks fire `InitiateCheckout` / `begin_checkout`.

## Old URLs
`next.config.mjs` redirects old hovernest.com paths (/internships, /about, /products, /pricing, /contact, /gallery, /blog/*) to the new pages.
