# AURAA STUDIO — Release, Version & Backup Ledger

**Repository:** `rockyaisecurity777-oss/auraa-studio`  
**Production Domain:** `https://auraastudio.in` (`www.auraastudio.in`)  
**Hosting:** Cloudflare Pages (`auraa-studio`)  
**Account ID:** `da361e87ce49f2cd070be9ddcef73cfe`  
**Zone ID:** `adddacb6ab9d391be1d40e582a9cee75`  
**Active Nameservers:** `clay.ns.cloudflare.com`, `gigi.ns.cloudflare.com`  
**Backup Location:** `My Drive/AURAA_STUDIO_MASTER_COLLECTIONS/09_Release_Backups/`

---

## 1. Release History

| Version | Date (IST) | Git Tag / Commit | Cloudflare Deployment | Backup Archive | Status | Summary |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`v3.5.1`** | `2026-12-21` | `v3.5.1` (`main`) | Pending deploy | `auraa-studio-v3.5.1-2026-12-21.zip` | **RELEASING** | Replaced with original transparent `siddheshwara-emblem.png` (1254×1254 RGBA), continuous 360° spin in all 3 partner positions + hero pedestals & glowing Jyothi rails. |
| `v3.5.0` | `2026-12-21` | `v3.5.0` (`9382741`) | `0f8b0240.auraa-studio.pages.dev` | `auraa-studio-v3.5.0-2026-12-21.zip` | Superseded | Added sacred Siddheshwara emblem (zero text), two-sided hero glowing Jyothi flames + falling emblems, and emblem in `#partner`, `#visit-us`, and footer. |
| `v3.4.2` | `2026-12-21` | `v3.4.2` (`135f35b`) | `b729fa19.auraa-studio.pages.dev` | `auraa-studio-v3.4.2-2026-12-21.zip` | Superseded | Fixed `.gallery-masonry` stuck at `opacity: 0` (`threshold: 0.01`, removed `reveal`); edge cache purged; domain live over HTTPS. |
| `v3.4.1` | `2026-12-20` | `v3.4.1` (`2b7c183`) | `a6370c6f.auraa-studio.pages.dev` | Git tag `v3.4.1` | Superseded | Initial Cloudflare Pages production deploy; logo matched to dark emerald theme. |
| `v3.4.0` | `2026-12-20` | `v3.4.0` (`8876257`) | — | Git tag `v3.4.0` | Archived | Cloudflare launch config (`_headers`, `_redirects`, `wrangler.jsonc`), canonical SEO, `sitemap.xml`, `deploy-auraastudio.sh`. |
| `v3.3.1` | `2026-12-20` | `v3.3.1` (`d0cf1a3`) | — | Git tag `v3.3.1` | Archived | Official AURAA STUDIO logo + rate updated to ₹800/sq.ft. |
| `v3.3.0` | `2026-12-19` | `v3.3.0` (`d73deac`) | — | Git tag `v3.3.0` | Archived | 64-artwork gallery, lightbox customizer, Drive master library, bulk buyer plan. |
| `v3.2.1` | `2026-12-19` | `v3.2.1` (`e8b40fc`) | — | Git tag `v3.2.1` | Archived | Added James AI Solutions footer credit. |
| `v3.2.0` | `2026-12-19` | `v3.2.0` (`69265ff`) | — | Git tag `v3.2.0` | Archived | 60-artwork milestone (Pattachitra, Tanjore, Warli, Kalamkari). |
| `v3.1.0` | `2026-12-19` | `v3.1.0` (`c4ad647`) | — | Git tag `v3.1.0` | Archived | Authentic Puri Jagannath Triad + 7 Horses + Pichwai + Madhubani. |
| `v3.0.0` | `2026-12-19` | `v3.0.0` (`6c981fe`) | — | Git tag `v3.0.0` | Archived | 53-artwork milestone across deities, temples, Karnataka pride & festivals. |
| `v2.1.0` | `2026-12-19` | `v2.1.0` (`d663f14`) | — | Git tag `v2.1.0` | Archived | 10 Meta AI artworks + Interactive Vastu Wall Guide. |
| `v2.0.0` | `2026-12-19` | `v2.0.0` | — | Git tag `v2.0.0` | Archived | 6-Petal Lotus SVG, 10 services, pre-order tray, Cloudflare compatibility. |

---

## 2. Standard Release Checklist (Every Future Update)
1. **Branch / Diff Review:** Verify all edits with `git status` and `git diff` (keep `_headers`, `_redirects`, `sitemap.xml`, `robots.txt` intact).
2. **Version Bump:** Update `CHANGELOG.md`, `HANDOVER.md`, and this ledger using Semantic Versioning (`MAJOR.MINOR.PATCH`).
3. **Backup Archive:** Create a clean ZIP snapshot in `AURAA_STUDIO_MASTER_COLLECTIONS/09_Release_Backups/auraa-studio-vX.Y.Z-YYYY-MM-DD.zip`.
4. **Commit & Tag:** Commit on `main`, create annotated tag `git tag -a vX.Y.Z -m "..."`, and push `git push origin main --tags`.
5. **Deploy:** `npx -y wrangler@3 pages deploy . --project-name=auraa-studio --branch=main`
6. **Cache Purge (if JS/CSS changed):** Purge `/app.js` and `/styles.css` in Cloudflare zone `adddacb6ab9d391be1d40e582a9cee75`.
7. **Live Smoke Check:** Verify `HTTP/2 200` and expected DOM/JS on `https://auraastudio.in` and `https://www.auraastudio.in`.

---

## 3. Instant Rollback Procedure
- **Option A (Cloudflare Dashboard — ~10 seconds):**
  Workers & Pages → `auraa-studio` → Deployments → select prior deployment (e.g., `a6370c6f`) → **Rollback to this deployment**.
- **Option B (From Git Tag):**
  ```bash
  git checkout v3.4.1
  npx -y wrangler@3 pages deploy . --project-name=auraa-studio --branch=main
  git checkout main
  ```
- **Option C (From Google Drive ZIP Backup):**
  Unzip the desired snapshot from `AURAA_STUDIO_MASTER_COLLECTIONS/09_Release_Backups/` and deploy with Wrangler.

---

## 4. Planned Next Release (`v3.5.1` / Optional)
- Swap `assets/siddheshwara-emblem.jpg` if the user later wants to compare with ChatGPT's saved `siddheshwara-emblem.png`.
