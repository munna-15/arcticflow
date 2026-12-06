# ArcticFlow HVAC (Next.js + Tailwind)

Config-driven HVAC company website. All client content lives in `config/`; components never hardcode company data.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

Requires Node 20+.

## Swap in a new client (about 30 minutes)

| Step | What | File |
|---|---|---|
| 1 | Name, tagline, logo text, URL, agency | `config/site.ts`, `config/seo.ts` |
| 2 | Phone, email, address, form endpoint | `config/contact.ts` |
| 3 | Colors and fonts | `config/brand.ts` |
| 4 | Services, FAQs, hours, service area | `config/services.ts`, `faqs.ts`, `business-hours.ts`, `service-areas.ts` |
| 5 | Page copy | `config/home.ts`, `about.ts`, `pages.ts`, `projects.ts`, `testimonials.ts` |
| 6 | Photos: drop files into `public/images/` using the same base name (e.g. `hero.webp`) | `config/images.ts` |
| 7 | Go live: set `isDemo: false`, set `contact.formEndpoint`, deploy | `config/site.ts` |

`isDemo: false` removes the demo bar and "Demo" tags, allows indexing and publishes sitemap + LocalBusiness data.

Images: a key whose `placeholder: true` entry has a matching file (`.webp`, `.avif`, `.png`, `.jpg`) in `public/images/` uses it automatically. If no file exists, a navy gradient shows instead.
