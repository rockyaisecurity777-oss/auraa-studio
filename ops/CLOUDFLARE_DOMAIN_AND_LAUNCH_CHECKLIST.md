# AURAA STUDIO — Cloudflare Hosting & Custom Domain Checklist

This repository is **100% static, zero-build, and Cloudflare-ready** (`_headers`, `_redirects`, `wrangler.jsonc` included).

## Option A: Connect GitHub to Cloudflare Pages (Recommended — Auto-Deploy)
1. Log into **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select repository: **`rockyaisecurity777-oss/auraa-studio`**.
3. Build settings:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `/` *(or `.`)*
4. Click **Save and Deploy** — live globally on Cloudflare Edge in ~20 seconds with free unlimited bandwidth!

## Option B: One-Command CLI Deploy
```bash
npx wrangler pages deploy . --project-name=auraa-studio
```

## Custom Domain Setup (`auraastudio.in`)
1. Buy `auraastudio.in` (Cloudflare Registrar / Namecheap / GoDaddy).
2. In Cloudflare Pages → **Custom domains** → **Set up a custom domain** → enter `auraastudio.in` and `www.auraastudio.in`.
3. Set SSL/TLS encryption mode to **Full (strict)** and enable **Always Use HTTPS**.
4. Once live, update the URL in:
   - `index.html` (`og:image`, JSON-LD `image`)
   - `sitemap.xml` & `robots.txt`
   - `@auraa_studio_bengaluru` Instagram bio
   - WhatsApp Business profile (`+91 91642 54411`)
   - Google Business Profile (Jayanagar 3rd Block)
