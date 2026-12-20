# AURAA STUDIO — Complete Project Handover Document

**Prepared by:** James AI Solutions (https://jamesaisolutions.com)  
**Client:** AURAA STUDIO (ಔರಾ ಸ್ಟುಡಿಯೋ)  
**Date:** 20 December 2026  
**Latest Release:** `v3.4.1` (GitHub `main`)

---

## 1. Verified Client & Studio Details
- **Brand Name:** `AURAA STUDIO` (double `A`, single `STUDIO`)
- **Kannada Name:** `ಔರಾ ಸ್ಟುಡಿಯೋ`
- **Owner / Primary Contact:** Supreeth A (`ಸುಪ್ರೀತ್ ಎ`)
- **WhatsApp / Enquiry Phone:** `+91 91642 54411`
- **Current Email (on legacy flyers):** `aurrastudio11@gmail.com` *(recommend standardizing to `hello@auraastudio.in` or `auraastudio.bengaluru@gmail.com`)*
- **Studio Address:** No. 315, 10th A Main Road, Jayanagar 3rd Block, Bengaluru – 560011
- **Same-Street Framing Partner:** Siddeshwara Arts & Frames — No. 344, 10th A Main Road, Jayanagar 3rd Block, Bengaluru – 560011 (`+91 98803 99313`)
- **Instagram Handle:** `@auraa_studio_bengaluru` (https://www.instagram.com/auraa_studio_bengaluru/)
- **In-House Printer:** MAXJET Flatbed UV Printer (CMYK + UV LED curing)
- **Domain:** `auraastudio.in` *(purchased on Hostinger — awaiting email verification & Cloudflare nameserver update)*

---

## 2. Live URLs & Codebase Locations
- **Active Preview Website (HTTP/2 200, HTTPS):** https://rockyaisecurity777-oss.github.io/auraa-studio/
- **Target Production Domain:** https://auraastudio.in/
- **GitHub Repository:** https://github.com/rockyaisecurity777-oss/auraa-studio (`main` · latest tag `v3.4.1`)
- **Local Git Repo:** `/Users/rr/Library/CloudStorage/GoogleDrive-rockyaisecurity777@gmail.com/My Drive/auraa-studio-website`
- **Google Drive Master Collections (72+ organized files across 8 folders):**
  `/Users/rr/Library/CloudStorage/GoogleDrive-rockyaisecurity777@gmail.com/My Drive/AURAA_STUDIO_MASTER_COLLECTIONS/`
  - `01_Sanatana_Deities/`
  - `02_Sacred_Bharat_Temples/`
  - `03_Karnataka_Pride_Nature/`
  - `04_Vastu_Bestsellers_Folk_Art/`
  - `05_Family_Weddings_Festivals/`
  - `06_Studio_Services_Showcase/`
  - `07_Logo_And_Branding/`
  - `08_Catalogs_And_B2B_Plans/`

---

## 3. Website Features Shipped (`v3.4.1`)
- **Zero-build static stack** (`index.html`, `styles.css`, `app.js`) — ultra-fast, zero `node_modules`, Cloudflare Pages & GitHub Pages ready
- **3D Universe Warp Starfield + Shooting Comets + Tumbling 3D Raindrop Photo Cascade** hero
- **Official AURAA STUDIO Logo** (`assets/auraa-official-logo.jpg`) seamlessly blended onto dark emerald (`#071f18`) in header & footer + favicon
- **Pure Zero-Price Visual Gallery (`#gallery`)** — **64 unique ultra-HD artworks** (Sanatana Dharma deities, verified Puri Jagannath Triad in exact left-to-right order *Balabhadra White | Subhadra Yellow | Jagannath Black*, sacred temples, Karnataka pride, 7 Running White Horses, Pichwai, Madhubani, Pattachitra, Tanjore, Warli, Kalamkari, Shrinathji, Adiyogi, Vastu Waterfall, Om Mandala, traditional families & festivals)
- **Multi-Select Pre-Order Tray → WhatsApp (`+91 91642 54411`)**
- **Interactive Print / Size / Finish / Bulk-Qty Customizer** inside the lightbox (`1` to `5000+` pcs with automatic `10+` / `50+` / `200+` bulk tier badges)
- **Interactive Vastu & Divine Vibes Wall Guide (`#vastu`)**
- **Point-Wise 10 Services + 4-Step Custom Workflow (`#services`)**
- **Live Size & Price Calculator (`#calculator`)** — custom `W×H` sq. ft. pricing at **`₹800/sq.ft.`** (updated from `₹450`), presets, add-ons, 50% advance, live aspect-ratio mockup, pre-filled WhatsApp order builder
- **Studio Showcase & 4 Verified Instagram Reel Cards (`#studio-showcase`)**
- **UV Gloss Acrylic vs. Matte Canvas Comparison Slider**
- **EN / ಕನ್ನಡ (English / Kannada) Bilingual Switcher**
- **Google Maps Embed (`#visit-us`) + `LocalBusiness` JSON-LD Schema + Canonical SEO + `sitemap.xml` + `robots.txt`**
- **Cloudflare Pages Config:** `_headers`, `_redirects`, `wrangler.jsonc`, `deploy-auraastudio.sh`
- **Agency Footer Credit:** *Powered by [James AI Solutions](https://jamesaisolutions.com)*

---

## 4. Operations & Strategy Playbooks Included (`ops/`)
1. `ops/AURAA_STUDIO_Master_Operations_Tracker.csv` — Google Sheets-ready order, COGS, profit margin, advance, preview & delivery tracker
2. `ops/AURAA_STUDIO_Profit_And_Pricing_Model.md` — unit economics (55–76% gross margin targets) + Bengaluru → Karnataka → Pan-India P&L model
3. `ops/WHATSAPP_24x7_AND_GOOGLE_MAPS_PLAYBOOK.md` — 24/7 WhatsApp Business greeting/away/quick-reply scripts + Google Maps ranking checklist
4. `ops/SEASONAL_SALES_AND_BESTSELLER_RESEARCH.md` — Amazon/Flipkart bestseller matrix, iconography QA rules, 12-month Karnataka festival calendar, MAXJET daily batching
5. `ops/MASS_BULK_AND_CATALOG_MASTER_PLAN.md` — 8 bulk buyer personas, MOQ tiers & outreach scripts
6. `ops/META_AI_50_PLUS_SANATANA_PROMPTS.md` — 55 ready copy-paste Meta AI prompts
7. `ops/CLOUDFLARE_DOMAIN_AND_LAUNCH_CHECKLIST.md` & `ops/ONE_CLICK_GO_LIVE_TOMORROW.md`

---

## 5. Pending 3-Step Go-Live Checklist (`auraastudio.in` on Cloudflare)
1. **Verify domain email in Hostinger** and create/open a new **Cloudflare account** → **Add a site** → `auraastudio.in` (**Free**) → copy the **2 Cloudflare nameservers**.
2. **In Hostinger hPanel → Domains → `auraastudio.in` → DNS / Nameservers**, replace Hostinger defaults with those **2 Cloudflare nameservers** and **Save**.
3. **In Cloudflare → Workers & Pages → Create → Pages → Connect to Git:**
   - Repo: `rockyaisecurity777-oss/auraa-studio`
   - Branch: `main` | Framework: `None` | Build command: *(blank)* | Output directory: `/`
   - Add custom domains: `auraastudio.in` and `www.auraastudio.in`
   - SSL/TLS: **Full (strict)** + **Always Use HTTPS**

---

## 6. Open Client Confirmations with Supreeth A
- Exact studio walk-in timings (weekday / Sunday)
- Final email decision (`aurrastudio11@gmail.com` vs. `hello@auraastudio.in`)
- Exact supplier COGS confirmation for final B2B bulk floor pricing
- Max print bed size on the MAXJET flatbed & carpet printing turnaround SLA
