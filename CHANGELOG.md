# AURAA STUDIO — Changelog & Semantic Versioning

All changes follow **Semantic Versioning** (`MAJOR.MINOR.PATCH`), matching our enterprise GitHub release standard.

## Standard Naming Convention
- **Official Brand Name:** `AURAA STUDIO` (double `A`, single `STUDIO` — never `AURA` or `AURAA STUDIO STUDIO`)
- **Kannada Brand Name:** `ಔರಾ ಸ್ಟುಡಿಯೋ`
- **Instagram Handle:** `@auraa_studio_bengaluru`
- **Recommended Domain:** `auraastudio.in` (fallback: `auraastudio.co.in` / `auraastudioblr.in`)
- **Recommended Email:** `hello@auraastudio.in` (after domain setup) or `auraastudio.bengaluru@gmail.com`
- **WhatsApp Business:** `+91 91642 54411`
- **GitHub Repository:** `rockyaisecurity777-oss/auraa-studio`

---

## [v3.5.1] — 2026-12-21
### Changed
- **Replaced with Original Siddheshwara Emblem (`assets/siddheshwara-emblem.png`, 1254×1254 transparent RGBA PNG):** Swapped out the temporary generated Jyothi emblem (`siddheshwara-emblem.jpg`) for the exact original vibrant red/green/blue/yellow interlocking **S** Siddheshwara emblem (zero text/numbers/dates). Archived in `AURAA_STUDIO_MASTER_COLLECTIONS/07_Logo_And_Branding/siddheshwara-emblem.png`.
- **Catchy 360° Revolving Animation (`@keyframes emblemSpin360`):** Removed `mix-blend-mode: screen` & circular crop so the true transparent PNG and crisp outlines shine against dark emerald with a golden glow. Applied smooth continuous 360° rotation across all 3 partner placements (`#partner`, `#visit-us`, footer) and both hero Jyothi pedestals (speeding up on hover), while keeping the two-sided glowing Jyothi flames and falling rotating emblems on the homepage hero.

## [v3.5.0] — 2026-12-21
### Added
- **Sacred Siddheshwara Arts & Frames Emblem (`assets/siddheshwara-emblem.jpg`):** Vibrant gold/emerald/ruby brass deepa & lotus emblem on solid black (seamlessly blended with `mix-blend-mode: screen`), zero text/numbers/dates. Also archived in `AURAA_STUDIO_MASTER_COLLECTIONS/07_Logo_And_Branding/`.
- **Two-Sided Glowing Jyothi Flames & Falling Emblems on Hero:** Added left and right `.jyothi-rail` bands with flickering glowing Jyothi flames above emblem pedestals and gently falling rotating emblems (`@keyframes jyothiFlicker`, `@keyframes emblemFall`). Mobile-safe and respects `prefers-reduced-motion`.
- **Emblem Placed in All 3 Key Partner Locations:**
  1. **Framing Partner (`#partner`)** — prominent `76×76` emblem beside `Siddeshwara Arts & Frames`.
  2. **Address / Visit Us (`#visit-us`)** — inline `28×28` emblem before `Framing Partner: Siddeshwara Arts & Frames (No. 344, same street)`.
  3. **Footer (`.footer-bottom`)** — inline `24×24` emblem before `Framing Partner: Siddeshwara Arts & Frames (No. 344, 10th A Main Rd)`.

## [v3.4.2] — 2026-12-21
### Fixed
- Fixed critical live gallery visibility bug where `.gallery-masonry` (64 artworks, ~40,960px tall) stayed stuck at `opacity: 0` because `revealObserver` required `threshold: 0.12` (~4,915px visible simultaneously). Removed `reveal` from `.gallery-masonry` in `index.html` and lowered `revealObserver` threshold from `0.12` to `0.01` in `app.js`.

### Deployed & Infrastructure
- **Production domain LIVE on Cloudflare Pages:** `https://auraastudio.in` and `https://www.auraastudio.in` (`HTTP/2 200`, `server: cloudflare`, SSL/TLS `Full (strict)` + `Always Use HTTPS`).
- Nameservers active: `clay.ns.cloudflare.com`, `gigi.ns.cloudflare.com` (domain registrar remains Hostinger).
- Cloudflare Pages deployments: `a6370c6f` (`2026-12-20`, initial `v3.4.1` launch) → `b729fa19` (`2026-12-21`, `v3.4.2` gallery fix + edge cache purge).
- Added enterprise release & backup ledger (`ops/RELEASE_AND_BACKUP_LOG.md`) and versioned ZIP backup (`auraa-studio-v3.4.2-2026-12-21.zip` in `AURAA_STUDIO_MASTER_COLLECTIONS/09_Release_Backups/`).

## [v3.4.1] — 2026-12-20
### Fixed
- Matched official **AURAA STUDIO** logo background seamlessly to the site's dark emerald theme (`#071f18`) in both header & footer using lossless hue-preserving invert + `mix-blend-mode: screen` (no white box)

## [v3.4.0] — 2026-12-20
### Added
- **One-Click `auraastudio.in` Cloudflare Launch Ready:** Added full canonical, Open Graph, Twitter Card & JSON-LD `url`/`logo` metadata for `https://auraastudio.in/`
- Updated `sitemap.xml` with `#gallery`, `#vastu`, `#services`, `#calculator`, `#visit-us`
- Added executable `deploy-auraastudio.sh` (checks DNS + deploys via Wrangler Pages) and `ops/ONE_CLICK_GO_LIVE_TOMORROW.md`

## [v3.3.1] — 2026-12-20
### Changed
- Replaced site header, footer & favicon logo with the **official uploaded AURAA STUDIO logo** (`assets/auraa-official-logo.jpg`, also archived in Google Drive `07_Logo_And_Branding/`)
- Updated pricing rate from **₹450/sq.ft.** to **₹800/sq.ft.** across KPI strip, collection cards, and Live Size & Price Calculator presets (`12×12"` → `₹800`, `24×18"` → `₹2,400`, `36×24"` → `₹4,800`, `48×36"` → `₹9,600`)

## [v3.3.0] — 2026-12-19
### Added
- **Interactive Gallery Print / Size / Finish / Bulk-Qty Customizer** inside the Lightbox (`1` to `5000+` pcs with automatic `10+` / `50+` / `200+` wholesale discount badges → WhatsApp order)
- **Organized Google Drive Master Library** (`My Drive/AURAA_STUDIO_MASTER_COLLECTIONS/` — 72 files across 8 category folders)
- **4 Viral Amazon/Flipkart Bestsellers (64 Total Unique Gallery Artworks!):** `Sri Shrinathji Emerald Pichwai`, `Adiyogi Shiva Sunrise`, `Golden Sunrise Vastu Waterfall`, `Sacred Gold Om Mandala`
- Added `ops/MASS_BULK_AND_CATALOG_MASTER_PLAN.md` (8 bulk buyer personas, MOQ tiers & ready outreach scripts)

## [v3.2.1] — 2026-12-19
### Added
- Added tasteful footer agency credit: **Powered by [James AI Solutions](https://jamesaisolutions.com)**

## [v3.2.0] — 2026-12-19
### Added
- **4 Traditional Handmade / Folk Art Masterpieces (60 Total Unique Gallery Artworks!):**
  - `Odisha Pattachitra — Sacred Krishna Leela`
  - `South Indian Tanjore Gold-Foil — Sri Lakshmi`
  - `Maharashtra Warli Folk Art — Village Harvest Dance`
  - `Andhra Kalamkari — Tree of Life`
- Checked DNS for `auraastudio.in` (not yet registered/delegated; ready for zero-downtime Cloudflare Pages connection)

## [v3.1.0] — 2026-12-19
### Fixed
- **Verified Authentic Puri Jagannath Triad Iconography:** Replaced `meta-jagannath-puri.webp` with exact Ratna Simhasana heritage left-to-right order (**LEFT:** Lord Balabhadra white • **CENTER:** Goddess Subhadra golden-yellow • **RIGHT:** Lord Jagannath jet-black with circular white eyes & crescent smile, Puri shikhara behind)

### Added
- **Amazon/Flipkart #1 Bestseller:** `7 Running White Horses (Vastu Sunrise)` (visually verified exact count = 7!)
- **Traditional Handmade / Folk Styles:** `Pichwai Kamadhenu & Sacred Lotus` + `Madhubani Peacocks & Tree of Life`
- Total unique Gallery artworks: **56**
- Added `ops/SEASONAL_SALES_AND_BESTSELLER_RESEARCH.md` (Amazon/Flipkart benchmarks, mandatory iconography QA checklist, Karnataka seasonal revenue calendar, MAXJET daily batching)

## [v3.0.0] — 2026-12-19
### Added
- **50+ Artwork Milestone Achieved!** Added **30 more ultra-HD Meta AI artworks** (40 total Meta AI `.webp` images + 13 studio/editorial visuals = **53 unique Gallery artworks**):
  - **Deities:** Saraswati, Murugan, Durga Maa, Sri Rama Darbar, Bal Krishna, Nandi, Chamundeshwari Devi, Ayyappa Swamy, Ardhanarishvara, Narasimha Swamy, Dhanvantari, Annapoorneshwari
  - **Sacred Bharat Temples:** Ram Mandir Ayodhya, Brihadeeswarar Thanjavur, Meenakshi Amman Madurai, Golden Temple Amritsar, Belur Chennakeshava, Murdeshwar Shiva, Rameswaram Corridor, Konark Sun Temple
  - **Karnataka Nature & Pride:** Coorg Western Ghats, Jog Falls, Badami Cave Temples, Dancing Indian Peacock, Golden Backwaters
  - **Traditional Families & Festivals:** Wedding Couple, South Indian Baby Pattu Pavadai, Diwali Diyas & Rangoli, Ugadi Kalash, Abhishekam Deepam

## [v2.1.0] — 2026-12-19
### Added
- **10 ultra-HD Meta AI artworks** strictly focused on **Sanatana Dharma, sacred temples of Bharatadesha & traditional Indian families** (Tirupati Balaji, Ganesha, Jagannath Puri, Radha Krishna, Hanuman, Mahalakshmi, Hampi Stone Chariot, Mysuru Palace, Kashi Ganga Aarti, Traditional South Indian Family) — bringing live gallery to **23 unique artworks**
- **Interactive Vastu & Divine Vibes Wall Guide (`#vastu`)** — direction-wise auspicious art + ideal MAXJET UV finish + one-click WhatsApp consultation link

## [v2.0.0] — 2026-12-19
### Added
- Official **6-Petal Emerald & Gold Lotus Aura SVG logo** (`assets/auraa-lotus-logo.svg`) + browser favicon
- **Point-wise Services Showcase** (10 complete studio services + 4-step custom order workflow)
- **Gallery Multi-Select Pre-Order Tray** — visitors tap `+ Select` on any artworks and send the full custom wishlist straight to WhatsApp (`+91 91642 54411`)
- **Cloudflare Pages / Workers Assets compatibility** (`_headers`, `_redirects`, `wrangler.jsonc`, `ops/CLOUDFLARE_DOMAIN_AND_LAUNCH_CHECKLIST.md`)
- Full `v2.0.0` semantic version tag

## [v1.2.0] — 2026-12-19
### Added
- **3D Universe Warp Starfield + Shooting Comets** hero background
- **3D Tumbling Raindrop Photo Cascade** with clickable preview cards
- **Pure Zero-Price Inspiration Gallery** (`#gallery`) focused strictly on **Sanatana Dharma, sacred temples of Bharatadesha, nature, traditional families, and Auraa Studio services**
- `Kedarnath Dham Golden Sunrise` artwork + 55-prompt free Meta AI pack

## [v1.1.0] — 2026-12-19
### Added
- Studio Showcase mosaic & 4 verified `@auraa_studio_bengaluru` Instagram Reel cards
- Interactive Google Maps Jayanagar 3rd Block pin + `LocalBusiness` JSON-LD SEO schema
- `robots.txt` + `sitemap.xml`
- Enterprise Ops Suite (`ops/AURAA_STUDIO_Master_Operations_Tracker.csv`, Profit Model, 24/7 WhatsApp & Maps Playbook)

## [v1.0.0] — 2026-12-19
### Added
- Initial launch website for AURAA STUDIO Bengaluru with EN/ಕನ್ನಡ toggle, Live Size & Price Calculator, UV Gloss vs. Matte Canvas slider, and Corporate B2B rate card
