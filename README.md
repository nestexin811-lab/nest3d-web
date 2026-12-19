# Nest3D website

The new nest3d.in, built from the approved design **Option A v5**.

- **Next.js 16** (App Router), static pages refreshed every 60 seconds, so it is fast on phones.
- **Sanity CMS** at `/studio`, so the team can edit text, projects, articles and images without code.
- Hosted on **Vercel**.

Until Sanity is connected, every page shows the placeholder content in `lib/placeholder.ts`.
Anything in `[square brackets]` is waiting for real data.

## Pages

| Page | Address |
| --- | --- |
| Home | `/` |
| Portfolio and case studies | `/work`, `/work/[slug]` |
| Services | `/services` |
| Interactive VR sales tool | `/interactive-vr` |
| Industries | `/industries`, `/industries/[slug]` |
| Markets (USA, UK, UAE, Australia, Canada) | `/markets`, `/markets/[slug]` |
| About and careers | `/about` |
| Insights (blog) | `/insights`, `/insights/[slug]` |
| Get a quote (4-step form) | `/get-a-quote` |
| Campaign landing pages (for ads, not indexed) | `/lp/[slug]` |
| Privacy, Terms | `/privacy`, `/terms` |
| Content editor | `/studio` |

The 3D model showcase on the homepage is a placeholder, to be added later.

## SEO built in

Unique titles and descriptions per page, canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph image,
structured data (Organization/ProfessionalService, Service, Article, FAQ, CreativeWork), semantic headings,
lazy-loaded 360° tour and videos, optimised images (AVIF/WebP) through `next/image`.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

## Go live (one-time setup)

1. **Sanity**: create a free project at sanity.io/manage. Put its project ID in `NEXT_PUBLIC_SANITY_PROJECT_ID`.
   In the Sanity project's API settings, add your site address (and `http://localhost:3000`) as a CORS origin with credentials.
2. **Vercel**: import this GitHub repo at vercel.com/new, add the variables from `.env.example`, and deploy.
   Every pull request then gets its own preview link.
3. **Quote form emails** (optional): create a key at resend.com, verify `nest3d.in`, and set `RESEND_API_KEY`.
   Without it, form entries are only written to the Vercel logs.
4. Point the `nest3d.in` domain to Vercel.

## Editing content

Open `https://www.nest3d.in/studio`, sign in, and edit **Site settings** (contact details, homepage numbers, client logos,
showreel), **Projects**, **Services**, **Insights**, **Industries**, **Markets**, **Team**, **Testimonials** and
**Campaign landing pages**. Changes appear on the site within about a minute.
