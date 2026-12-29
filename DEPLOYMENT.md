# Deploying Sney Media (`sneymedia.com`) on Netlify Free

> **Do not publish publicly until Timothy Iloba has reviewed and approved all final copy, client assets, and contact form delivery** (see [`CONTENT_CHECKLIST.md`](./CONTENT_CHECKLIST.md)).

## 1. Local Development & Production Build

```bash
npm install
npm run dev      # Local development server
npm run build    # Outputs static site to ./dist
npm run preview  # Preview production build locally
```

## 2. Deploy from GitHub to Netlify Free

1. Push this repository to a GitHub repository (private or public).
2. Log in to [Netlify](https://app.netlify.com/) and select **Add new site → Import an existing project**.
3. Connect GitHub and select the repository.
4. Confirm build settings (also defined in [`netlify.toml`](./netlify.toml)):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**. Netlify will assign a temporary preview URL (`https://<site-name>.netlify.app`) so Timothy can review everything privately before connecting `sneymedia.com`.

## 3. Enable & Test Netlify Forms Delivery

Both the homepage enquiry form and `/contact/` page use Netlify Forms (`name="project-enquiry"` with `data-netlify="true"` and honeypot spam protection).

1. In the Netlify dashboard, go to **Project configuration → Forms** and confirm **Form detection** is enabled (if you enable it after the first deploy, trigger one **Clear cache and deploy site**).
2. Go to **Forms → Form notifications → Add notification → Email notification**:
   - **Event to listen for:** New form submission
   - **Email to notify:** `sneymedialtd@gmail.com` (update later once `hello@sneymedia.com` or another domain inbox is active)
   - **Form:** `project-enquiry`
3. Open the live Netlify preview URL, submit a real test enquiry on both `/` and `/contact/`, and verify:
   - The submission appears under **Netlify → Forms → project-enquiry**.
   - An email notification arrives at `sneymedialtd@gmail.com`.
   - The UI displays the real success confirmation message without page errors.

## 4. Connect `sneymedia.com` (Preserving Email & DNS Settings)

To avoid breaking any existing or planned domain email, **keep DNS hosted at your current registrar unless you intentionally migrate every record**.

1. In Netlify, open **Domain management → Add a domain** and enter `sneymedia.com` (Netlify will also configure `www.sneymedia.com` to redirect to `sneymedia.com`).
2. **Preserve all existing email records** at your DNS registrar — **do not delete or overwrite**:
   - `MX` records (mail routing)
   - `TXT` records for `SPF` (`v=spf1 ...`), `DKIM` (`_domainkey`), and `DMARC` (`_dmarc`)
3. Add or update **only the web records** Netlify instructs (using external DNS):
   - Apex (`@` / `sneymedia.com`): `A` record pointing to Netlify's load balancer IP (`75.2.60.5`) — or `ALIAS`/`ANAME` if your DNS provider supports it.
   - `www` subdomain: `CNAME` record pointing to `<your-site-name>.netlify.app`.
4. Wait for DNS propagation, then verify in **Netlify → Domain management → HTTPS** that the free Let's Encrypt TLS certificate is provisioned and **Force HTTPS** is enabled.
5. Once domain email (e.g. `hello@sneymedia.com`) is verified and tested, update `SITE.email` in [`src/data/site.ts`](./src/data/site.ts), update the fallback email in [`src/components/ContactForm.astro`](./src/components/ContactForm.astro), and update the Netlify Forms notification target.
