# Sney Media (`sneymedia.com`) — Search Engine & Analytics Setup Guide

All technical SEO foundations are already built into the Astro site (canonical URLs, XML sitemap, `robots.txt`, `www → sneymedia.com` 301 redirects, staging `noindex` protection, Open Graph/Twitter previews, WebP responsive images, and JSON-LD structured data).

No tracking scripts or placeholder verification IDs are hardcoded into the site.

## 1. Before Connecting `sneymedia.com`
- Confirm DNS preserves all email records (`MX`, `SPF`, `DKIM`, `DMARC`) — see [`DEPLOYMENT.md`](./DEPLOYMENT.md).
- Configure your host so **both** `sneymedia.com` and `www.sneymedia.com` point to your deployment:
  - **Preferred canonical domain:** `https://sneymedia.com`
  - **Domain redirects temporarily removed:** No `www` / apex redirect rules are active in [`vercel.json`](./vercel.json) or [`netlify.toml`](./netlify.toml), so both your Vercel/Netlify preview URL and `sneymedia.com` work independently without redirect loops. Once your domain is connected and verified, configure the single canonical redirect (`www` → apex OR apex → `www`) in **one place only** (your host's Domains dashboard — not both the dashboard and config files).
- Staging / preview deploys automatically emit `noindex, nofollow` in `<meta name="robots">` and `Disallow: /` in `robots.txt` whenever Netlify `CONTEXT !== "production"` or Vercel `VERCEL_ENV !== "production"`.

## 2. Google Search Console
1. Visit [Google Search Console](https://search.google.com/search-console) and add a **Domain** property for `sneymedia.com` (recommended — covers `http`, `https`, `www`, and apex).
2. Add the DNS `TXT` record Google provides at your domain registrar and click **Verify**.
   - *Alternative (URL prefix method):* Set the environment variable `PUBLIC_GOOGLE_SITE_VERIFICATION` in Netlify/Vercel to the exact token value from Google's HTML meta tag and redeploy. [`BaseLayout.astro`](./src/layouts/BaseLayout.astro) will automatically render `<meta name="google-site-verification" ... />`.
3. Once verified, open **Sitemaps** and submit:
   ```
   https://sneymedia.com/sitemap-index.xml
   ```
4. Use **URL Inspection** to request indexing for key URLs:
   - `https://sneymedia.com/`
   - `https://sneymedia.com/services/`
   - `https://sneymedia.com/work/`
   - `https://sneymedia.com/work/vegan-yes/`
   - `https://sneymedia.com/work/julis-way/`
   - `https://sneymedia.com/about/`
   - `https://sneymedia.com/contact/`

## 3. Bing Webmaster Tools
1. Visit [Bing Webmaster Tools](https://www.bing.com/webmasters) and choose **Import from Google Search Console** (fastest — verifies automatically and imports your sitemap).
2. *Alternative:* Set `PUBLIC_BING_SITE_VERIFICATION` in Netlify/Vercel to Bing's `<meta name="msvalidate.01">` value and redeploy.
3. Confirm `https://sneymedia.com/sitemap-index.xml` is listed and successfully fetched.

## 4. Google Analytics 4 (Optional)
No GA4 script is installed until you create a verified property.
1. Create a GA4 property at [analytics.google.com](https://analytics.google.com/) and create a **Web** data stream for `https://sneymedia.com`.
2. Copy your real Measurement ID (`G-XXXXXXXXXX`).
3. Add an environment variable `PUBLIC_GA4_ID` in Netlify/Vercel, and insert the official GA4 `gtag.js` snippet inside `<head>` in [`BaseLayout.astro`](./src/layouts/BaseLayout.astro) gated behind `import.meta.env.PUBLIC_GA4_ID`.
4. Update the Privacy Notice ([`src/pages/privacy.astro`](./src/pages/privacy.astro)) to disclose analytics cookies if you enable GA4.

## 5. Social Sharing Cache Checks
After `sneymedia.com` is live, verify the `1200 × 630` preview card (`/images/og-share.jpg`) using:
- **LinkedIn:** [Post Inspector](https://www.linkedin.com/post-inspector/)
- **Facebook / WhatsApp:** [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/)
- **X (Twitter):** Paste `https://sneymedia.com/` into a draft post to confirm large image card rendering.
