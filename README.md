# Kodaro: web dev agency site (Next.js, App Router)

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Pages
`/` `/about` `/services` `/works` `/pricing` `/contact`, plus the `/api/contact` route.

## Edit content
`lib/site.js` holds the brand name, email, city, services, works, plans and FAQs.
Styling is in `app/globals.css` (colour variables at the top).

## Contact form
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` (a sender on a domain verified in Resend).
Until then the form shows an error with a mailto fallback. Add rate limiting before launch.

## Replace before launch
- Brand name "Kodaro" (check domain/trademark availability) and email
- City ("Lagos, Nigeria"; the globe art is in `public/globe.svg`)
- Client count (`00+`), quote and "Your Name"
- Sample concept projects, prices, delivery times, payment/ownership FAQ answers
- Logo and favicon (`app/icon.svg`)

## Deploy
Needs a Node host (Vercel, or `npm start` on a VPS) because of the contact route.
