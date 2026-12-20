# deepinsights.studio

Static site for **Deep Insights Studio** — an Istanbul-based communications agency
working in health tourism, with clients in Türkiye, the UK and the US.

Live: <https://deepinsights.studio>

## Why it is built this way

The previous site was a React single-page app. Its HTML source was an empty
`<div id="root">`, so a crawler that does not execute JavaScript saw nothing at
all. Every page here is **pre-rendered HTML at build time** — view-source shows
the full text, headings, links and structured data without running a line of
script. That was the hard requirement behind the rebuild.

- **Astro 7**, static output (`output: 'static'`, `build.format: 'file'`,
  `trailingSlash: 'never'`) — URLs are `/about`, not `/about/`.
- **Tailwind CSS 4** through `@tailwindcss/vite`, with the brand palette as
  `@theme` tokens in `src/styles/global.css`.
- **No client bundle.** The build emits zero JavaScript files; roughly 700 bytes
  of inline script handle the sticky header, the mobile panel and the case-study
  treatment switcher. Everything works with JavaScript disabled.
- **Bilingual.** English at the root, Turkish under `/tr/` with localised paths
  (`/about` ↔ `/tr/hakkimizda`). Reciprocal `hreflang` plus `x-default`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run preview  # serve dist/ locally
```

Node 20 or newer.

## Layout

```
public/              static assets, served as-is (fonts, images, video, .htaccess)
src/
  consts.ts          site-wide facts: URL, team, partners, markets, address
  content.config.ts  the `insights` collection schema
  content/insights/  articles — en/*.md and tr/*.md, paired by `key`
  i18n/
    routes.ts        logical page key → real path, per language
    ui.ts            interface strings
    pages.ts         page copy (home, about, services, cases, insights, contact)
    about.ts         About page copy (that page has its own design system)
    cases.ts         case-study content
  layouts/Base.astro head, canonical, hreflang, Open Graph, icons, JSON-LD
  lib/
    insights.ts      collection helpers, EN↔TR pairing
    schema.ts        the connected schema.org @graph
  components/        Nav, Footer, Icon, SocialIcon, Breadcrumb, Partners, Faq, …
  views/             one file per page type, imported by the route files
  pages/             routes, plus the generated endpoints below
  styles/            global.css, case.css (case studies), about.css (About)
```

### Generated endpoints

| Route            | What it is |
|------------------|------------|
| `/sitemap.xml`   | Hand-rolled. The sitemap integration pairs languages by matching path *shape*, and our Turkish URLs are localised, so it silently emitted pages with no `hreflang` alternates. Here the pairing comes from `ROUTES` and the article `key`. |
| `/robots.txt`    | Search engines plus AI assistants, explicitly allowed. Being cited by an assistant *is* the business. |
| `/llms.txt`      | The [llmstxt.org](https://llmstxt.org) brief: who we are, what we do, every page with its description. |
| `/llms-full.txt` | Every article in full, as plain markdown. |
| `/rss.xml`       | English insights. |

## Adding an article

Create `src/content/insights/en/my-post.md` and, if there is a Turkish version,
`src/content/insights/tr/benim-yazim.md`. Give **both** the same `key` — that is
what pairs them for `hreflang` and the language switcher. Front matter:

```yaml
---
title: "…"
excerpt: "…"          # used as the meta description and the card summary
category: "Strategy"
tags: ["…"]
author: "esat-piroglu"
date: 2026-03-01
readTime: "6 min read"  # "6 dk okuma" in Turkish
key: "shared-slug"
---
```

The sitemap, RSS, `llms.txt`, `llms-full.txt`, the index pages and the JSON-LD
all pick it up on the next build. Nothing else to touch.

## Changing team, partners or markets

`src/consts.ts` is the single source of truth. `TEAM` becomes a
`schema.org/Person` node on every page; `sameAs` is what ties a person to their
real profiles, so fill in every URL you actually have and leave the array empty
rather than guessing. `PARTNERS` requires a `name` — it becomes the logo's alt
text, so a crawler can tell *whose* logo it is.

## Deploying

See [DEPLOY.md](DEPLOY.md).
