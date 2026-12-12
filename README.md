# Kainchi Dham Pilgrim Guide (`kainchidhamtemple.com`)

An independent, serene editorial devotional guide and travel concierge for devotees visiting **Shri Neem Karoli Baba Ashram (Kainchi Dham, Uttarakhand)**.

> **Transparency Notice:** Independent Pilgrim & Travel Resource — Not affiliated with the official Kainchi Dham Ashram Trust.

## Tech Stack
- **Vite** + **React 18**
- **React Router v6** (SPA routing across 6 core routes)
- **Tailwind CSS v3** (custom warm editorial palette: Parchment, Charcoal, Saffron, Deodar)
- **Lucide React** icons
- **Google Fonts**: `Lora` (editorial headings & devotional pull quotes) + `Inter` (clean body & UI)

## Routes
- `/` — Home (The Digital Sanctuary, live seasonal darshan strip, 4-pillar grid, first-timer snapshot, concierge strip, FAQ accordion + `FAQPage` JSON-LD)
- `/history` — Neem Karoli Baba & The 1964 Ashram (long-form editorial with Lora italic pull quotes)
- `/darshan-guide` — Interactive Summer/Winter timings toggle, Do's & Don'ts, June 15 Bhandara survival guide, FAQ accordion + `FAQPage` JSON-LD
- `/how-to-reach` — Interactive Origin Selector Tabs (Delhi NCR 320 km, Kathgodam 38 km, Pantnagar 70 km)
- `/where-to-stay` — Honest Ashram stay breakdown & comparison of Bhowali, Bhimtal, and Mehragaon/Nainital
- `/kumaon-circuit` — 2-Day & 3-Day Kumaon Spiritual Circuit itineraries

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Cloudflare Pages Deployment
```bash
npm run build
```
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **SPA Routing:** `public/_redirects` (`/* /index.html 200`) is automatically copied to `dist/_redirects` for seamless deep-link support on Cloudflare Pages.
