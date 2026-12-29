# Sney Media — Editable Image Slots & Launch Checklist

## Central Image Configuration
All six photography placements are managed from a single file: [`src/data/images.ts`](./src/data/images.ts).

Replace any temporary placeholder simply by overwriting the matching file inside `public/images/slots/` (no code changes needed), or update its `src` and `alt` fields in `src/data/images.ts`.

| Slot ID | File Path | Placement | Aspect Ratio | Recommended Size |
|---|---|---|---|---|
| `heroPrimary` | `public/images/slots/hero-primary.webp` | Homepage hero — **Live** (TikTok analytics mobile visual) | `4:5` | `1200 × 1500 px` |
| `heroSecondary` | `public/images/slots/hero-secondary.webp` | Homepage hero — **Live** (new store order notification) | `4:3` | `1448 × 1086 px` |
| `servicesFeature` | `public/images/slots/services-feature.webp` | Services section (`/` & `/services/`) — **Live** | `4:3` | `1448 × 1086 px` |
| `veganYesCaseStudy` | `public/images/slots/vegan-yes-case-study.webp` | `/`, `/work/`, and `/work/vegan-yes/` — **Live** (Chef Mauro + Vegan Yes dishes) | `4:3` | `1400 × 1050 px` |
| `julisWayCaseStudy` | `public/images/slots/julis-way-case-study.webp` | `/`, `/work/`, and `/work/julis-way/` — **Live** (`Juli's Way` website mockup) | `4:3` | `1448 × 1086 px` |
| `aboutAgency` | `public/images/slots/about-agency.webp` | About section (`/` & `/about/`) — **Live** (agency strategy desk photo) | `4:3` | `1000 × 726 px` |

## Media Already Live
- **Brand logo:** `public/images/Sney_Media_Web_Logo.png` (replace with high-resolution PNG/SVG master when available; unmodified archive kept at `public/images/sney-media-logo-original.png`).
- **Open Graph share card:** `public/images/og-share.jpg` (`1200 × 630 px`).
- **Chef Mauro (Vegan Yes) video review:** `public/media/chef-mauro-testimonial.mp4`, `public/media/chef-mauro-poster.webp`, `public/media/chef-mauro-captions.vtt`.
- **Juli's Way (Vegan Love Burger) video review:** `public/media/julis-way-testimonial.mp4`, `public/media/julis-way-poster.webp`, `public/media/julis-way-captions.vtt`.

## Pre-Launch Checks
- Confirm Netlify Forms email notifications go to `sneymedialtd@gmail.com` (see [`DEPLOYMENT.md`](./DEPLOYMENT.md)).
- Optional Vegan Yes candidate post links to review with Timothy before adding to `/work/vegan-yes/`:
  - `https://www.tiktok.com/@vegan_yes_london/photo/7574324904577830166`
  - `https://www.tiktok.com/@vegan_yes_london/video/7530920702858235158`
  - `https://www.tiktok.com/@vegan_yes_london/photo/7614394885143153942`
