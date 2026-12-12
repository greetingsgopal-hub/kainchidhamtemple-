# Kainchi Dham (`kainchidhamtemple.com`) — Devotion, Carried With You

A premium independent Indian devotional ecommerce storefront crafted with **Vite, React 18, React Router v6, Tailwind CSS, and Lucide React**, deployed on **Cloudflare Pages**.

> **Independent Brand Notice:** Kainchi Dham (`kainchidhamtemple.com`) is an independent commercial devotional brand. It is **not** affiliated with, endorsed by, authorised by, or partnered with the official Kainchi Dham Temple or Shri Neem Karoli Baba Ashram Trust. No temple donations, VIP darshan, accommodation, or puja bookings are sold.

## Design System
- **Palette:** Warm Ivory (`#F7F0E5`), Deep Saffron (`#A34E24`), Dark Earth Brown (`#39291F`), Antique Gold (`#B18A4B`), Natural Olive (`#68745A`), White (`#FFFFFF`).
- **Typography:** `Cormorant Garamond` (editorial serif headings) + `Inter` (modern sans-serif UI & body).

## Storefront Routes
- `/` — Editorial Homepage (Navigation, Hero, Brand Introduction, 6 Collections, Featured Products, Brand Story, Journal, Trust & Service + FAQs, Footer)
- `/shop` — Full catalog with live search, collection filters, and sorting
- `/collections` & `/collections/:slug` — 6 curated collections (Mala & Beads, Devotional Clothing, Blankets & Textiles, Books & Spiritual Reading, Hanuman Devotional Items, Sacred-Inspired Accessories)
- `/product/:slug` — Product Detail Pages with image gallery, verified material/origin specs, quantity controls, Add to Bag, wishlist, related products, and `Product` JSON-LD
- `/our-story` — Editorial brand story & craft philosophy
- `/journal` & `/journal/:slug` — Editorial essays on Kainchi Dham, Neem Karoli Baba, devotional traditions, and Hanuman devotion (`Article` JSON-LD)
- `/checkout` & `/order-confirmation` — Persistent shopping bag checkout recording transparent Order Inquiries while live payment gateway activation is pending
- `/account` — Saved wishlist & local order inquiries
- `/contact`, `/shipping-policy`, `/return-policy`, `/privacy-policy`, `/terms`

## Build & Deploy
```bash
npm install
npm run build
```
Cloudflare Pages auto-deploys from `main` using `npm run build` → `dist` (with `public/_redirects` for SPA routing).
