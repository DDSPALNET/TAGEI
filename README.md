# TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI) — Official Website

**Tagline:** Bridging Research, Policy, and Community.  
**Domain:** [www.tagei.org](https://www.tagei.org)

Lightweight static informational website built with React, TypeScript, Vite, Tailwind CSS, Lucide React, and React Router. Runs and builds with **zero external API keys, zero paid services, and zero required environment variables**.

---

## 1. Local Development & Build

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run lint
npm run build
```

---

## 2. Manual Configuration (`src/data/siteConfig.ts`)

All editable institutional links and contact settings live in **`src/data/siteConfig.ts`**:

- **Contact & WhatsApp:** `primaryEmail` (`info@tagei.org`), `secondaryEmail` (`info@kwaradevthesis.org`), `phone` / `whatsappNumber` (`+234 8060687789`), and Ilorin office address.
- **Social Media URLs:** Paste verified profile links into `socialChannels` (`url: 'https://...'`) for LinkedIn, X, Facebook, and Instagram.
- **Bank Transfer Details (Donations):** Fill in `donation.bankName`, `donation.accountName`, `donation.accountNumber`, and `donation.instructions` when ready to publish bank transfer details on the Get Involved page.

---

## 3. Contact & Application Forms

Forms (Contact, Research Associate, Trustee/Partner, Volunteer, Donation Enquiry, Policy Brief Request) validate inputs in the browser, store drafts and submission copies locally in `localStorage` (`BrowserSubmissionsPanel`), and generate ready-to-send **Email (`mailto:info@tagei.org`)** and **WhatsApp (`wa.me/2348060687789`)** actions—with no backend or third-party form API required.

---

## 4. Replacing Content, PDFs, & Images

- **PDF Publications (`/public/documents/`):** Upload official PDFs into `/public/documents/` and set `status: 'available'` and `fileUrl` inside `src/data/publications.ts` and `src/data/chapters.ts`.
- **Board, Team & News (`/src/data/`):** Update trustees, board profiles, impact metrics, news articles, and gallery entries in `src/data/board.ts`, `src/data/impactStats.ts`, and `src/data/news.ts`.

---

## 5. Deploying to Vercel & Connecting `www.tagei.org`

1. Push this repository to GitHub/GitLab/Bitbucket and import it in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`). No environment variables are needed.
2. `vercel.json` is included and configures SPA fallback rewrites (`/(.*) -> /index.html`).
3. Connect `tagei.org` and `www.tagei.org` under **Vercel → Domains** and update your DNS records (`A` record `@ -> 76.76.21.21`, `CNAME` `www -> cname.vercel-dns.com`).
