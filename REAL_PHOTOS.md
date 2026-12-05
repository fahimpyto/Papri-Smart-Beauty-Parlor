# Real Papri photos collected — 4 Dec 2026

Sources checked live: Papri Facebook page (public preview — full page is behind a login wall) and Papri Google Maps listing (25 photos listed; 10 accessible without sign-in, “See more” requires sign-in).

## Used on the website now
- **Owner (local file, supplied by owner):** `assets/owner.png` — hero + About. This is the permanent branding photo.
- **Google Maps (now local files, in Gallery):** storefront (2 angles), blue styling chairs/mirrors, teal interior, product shelves, pink treatment room, facial tray — downloaded 4 Dec 2026, see v10 note below.
- **Facebook (now local files, in Gallery):** owner profile photo (red sari, Jan 2024), client mirror selfie (1 Dec 2026) — downloaded 4 Dec 2026, see v10 note below.

## Collected but NOT used on the page (kept here for the owner)
- Google Maps: facial/threading price poster, massage price poster, pink Papri poster with phone/address — these are posters, better read in person than used as gallery art. **Note: real service prices are visible on those two price posters on Google Maps — owner should confirm those prices in text so they can be added to the Services menu.**
- Facebook: cover photo (owner in red, on a boat, Nov 2023), second client mirror selfie (1 Dec 2026).

## Update v8 — 4 Dec 2026 (hero rebuild)
- User supplied a high-resolution owner photo (`owner-image.png`, 1121×1403) and a storefront/facade image. Hero rebuilt around them: the hero now fills exactly the first screen (`100svh` minus header), the owner photo shows **in full** (contain, no crop), and the hero background is a purple gradient sampled from the photo’s own studio backdrop (#8c3df4 → #803ef4 → #6521cb) so the photo blends seamlessly. Text/buttons restyled for the purple hero (ivory text, white primary button).
- `assets/storefront.jpg` (16:9 from the supplied facade image) now replaces the Google Maps hotlinks in the gallery storefront tile and the Visit section photo.

## Update v6 — 4 Dec 2026 (polish)
- **All real photos enhanced:** owner + 6 bridal photos were colour-graded (auto-contrast, +warmth, +saturation, sharpening/unsharp mask) and re-saved — same people, same photos, premium finish. Owner is now `assets/owner.jpg`.
- **Services menu now has real-looking photos for every item:** Bridal = real Papri bridal photo, Party Makeup = real Papri bridal photo; Facial, Hair, Mani-Pedi and Threading use styled service still-life photos created for this menu in Papri’s ivory/maroon/gold palette (no faces, clearly service imagery — `assets/service-*.jpg`). Replace any of them with a real Papri photo of that service any time, same filename.
- **Image display redesigned:** hero photo in a gold-framed editorial panel (4:5), gallery in a 4-column editorial grid — portrait 3:4 for bridal/makeup, wide 16:10 spanning 2 columns for parlour interiors, gradient captions, and a tap-to-view-large lightbox. Service photos are 4:3 with gold border and soft shadow.

## Update — 4 Dec 2026 (owner uploads)
- **6 real bridal work photos** supplied by the owner are now LOCAL files (`assets/bridal-1.jpg` … `bridal-6.jpg`, compressed for web) and fill the Gallery’s Bridal filter. The bridal placeholder is gone.
- **1 more Google Maps photo** from the Maps link the owner shared was added to the Gallery (Parlour).
- 2 more price posters supplied and extracted — see `REAL_PRICES.md` (Bridal Bou Saj + Threading).

## Update v10 — 4 Dec 2026 (all photos now local)
- **Fixed the expiring-link risk:** all 8 hotlinked gallery photos are now local files in `assets/` and the page no longer loads any image from another site — every one of the 25 image references in `index.html` is local. Downloaded 4 Dec 2026 from the exact URLs the site was using: 6 Google Maps photos at 1200px wide (`assets/maps-styling.jpg`, `maps-treatment.jpg`, `maps-interior.jpg`, `maps-facial-tray.jpg`, `maps-products.jpg`, `maps-shared.jpg`) and 2 Facebook photos (`assets/fb-client-look.jpg` 1142×2048, `assets/fb-owner-profile.jpg` 960×960). Captions were simplified (no more "· Google Maps" / "· Facebook" tags) and the "From Google Maps" tile is now captioned "Massage Room", matching its photo. The gallery intro still notes the photos come from the parlour's own Maps listing and Facebook page; the full source URLs are kept in this file's history below.
- Original source URLs (kept for reference; no longer used by the page): Google Maps photos were `lh3.googleusercontent.com/gps-cs-s/...` links from the listing, Facebook photos were `scontent-del2-1.xx.fbcdn.net` (owner profile, Jan 2024) and `scontent-del3-2.xx.fbcdn.net` (client selfie, 1 Dec 2026).

## Important limits
- Facebook photo links are signed CDN links and **would have expired** around mid-2027 — now fixed in v10 by the local copies above, so the gallery no longer depends on them.
- No bridal *work* photos were among the 10 accessible Google Maps photos, and Facebook post photos sit behind the login wall — this was solved on 4 Dec 2026 when the owner uploaded 6 bridal photos directly (see update above). Hair work photos are still not on the site; upload them the same way any time.
- Full URL list is in the page source (`index.html`, Gallery section) and was verified live on 4 Dec 2026.
