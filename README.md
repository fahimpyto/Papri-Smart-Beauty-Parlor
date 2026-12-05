# Papri Smart Beauty Parlor — Redesigned Website (v2)

Version A redesign. See `Papri-Design-Improvement-Plan-v2.md` for the design plan and launch notes.

## How to use
1. Unzip anywhere. Open `index.html` in a browser — or upload the whole folder to any hosting (Netlify, Vercel, cPanel, GitHub Pages).
2. Files: `index.html` (page), `style.css` (design), `script.js` (booking/status/filters), `assets/` (images).

## Design applied
- **Palette (only these):** Warm Ivory `#FBF9F6`, Warm Sand `#F2ECE3`, Dusty Rose `#F5E6E4`, Soft Charcoal `#262220`, Deep Maroon `#7A1F3D` (signature CTA + the only dark section = Bridal), Champagne Gold `#C9A84C` (dividers/badges/stars only — never body text).
- **Fonts:** Cormorant Garamond (headlines), Manrope (body/prices), Hind Siliguri (Bangla lines) — loaded from Google Fonts.
- **Removed from old site:** falling petals, marquee, animated counters, dark cinematic hero, popup booking form, embedded map.
- **Booking:** real WhatsApp links to 8801746803436 everywhere. Each service pre-fills its own message. The booking form builds a live preview + a real `wa.me` link + Copy fallback. Sticky mobile bar: Call / Book / Directions.
- **Live status:** “Open now / Closed” is calculated for Asia/Dhaka, 10 AM–10 PM, and today is highlighted in the hours table.

## Update v3 — 4 Dec 2026
- **Open/Closed status is now truly live:** computed in Asia/Dhaka time with Intl (correct on any phone timezone), shows the live Dhaka clock + countdown (“opens in 9 min” / “closes in…”), and re-checks every 30 seconds. Note: at 9:50 AM “Closed” was correct — Papri opens at 10:00 AM.
- **Owner branding:** `assets/owner-hero.jpg` is the hero image and `assets/owner-about.jpg` is the About portrait — “Papri, Owner & Lead Artist”.
- **Real photos:** Gallery + Visit now use real photos hotlinked from Papri’s Google Maps listing and Facebook page. See `REAL_PHOTOS.md` for what was used, what was not, and the expiry warning on Facebook links.

## ⚠️ Before going live — replacements still open
The design is finished, but trust comes from real content:

1. **Service photos:** Service images are stored as `assets/service-*.jpg`; review each image for accuracy and replace any that needs updating while keeping the same filename. Bridal gallery images are `assets/bridal-1.jpg` through `assets/bridal-6.jpg`; confirm they are approved portfolio images before launch.
2. **Real prices:** Services currently say “Price on enquiry” — on purpose, because no real Papri prices have been supplied yet. Add a price in the `.price-note` span in `index.html` for each service once the owner confirms them. Do not publish invented prices.
3. **Exact review wording:** Review cards are summarised for design. Replace with exact Google/Facebook review text (with client permission) before launch.

## Real data used (verified)
Papri Smart Beauty Parlor · Day Night College Road, Daulatpur, Khulna 9202 · 01746-803436 · Open daily 10 AM–10 PM · 5.0★ Google (5 reviews) · Women-owned · Facebook page since 24 Nov 2021, ~26K followers · Training course included as a section.

## Test before launch
Open on a real Android phone: tap every Book button, send one test WhatsApp booking, tap Call and Directions, and check the page in bright sunlight (that is why the page is light ivory, not dark).
