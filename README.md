# Gavin Bond — Portfolio

A personal portfolio site built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Static, single-repo, and deployable to Vercel with zero config.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build locally
```

---

## Where to edit content

All content lives in `content/` — you shouldn't need to touch `app/` or `components/` for day-to-day updates.

| I want to change… | Edit this file |
|---|---|
| My name, headline, intro, social links, nav items | [`content/site.ts`](content/site.ts) |
| My photo | Add the image to `public/images/`, then set `photo` in [`content/site.ts`](content/site.ts) |
| Projects (add / edit / remove cards) | [`content/projects.ts`](content/projects.ts) |
| Blog posts | Add/edit `.mdx` files in [`content/posts/`](content/posts/) |
| Colors & fonts (design tokens) | [`app/globals.css`](app/globals.css) (`@theme` block) |

### Adding a project

Open [`content/projects.ts`](content/projects.ts) and add an object to the `projects` array:

```ts
{
  id: "my-project",              // any unique string
  title: "My Project",
  description: "One or two sentences.",
  group: "personal",             // "personal" | "class" (drives the filter tabs)
  tags: ["Python", "ML"],
  thumbnail: "/images/my-project.png", // optional; omit for a placeholder
  links: [                        // optional
    { label: "Live demo", href: "https://…" },
    { label: "Repo", href: "https://…" },
  ],
}
```

The card, the filter tabs, and the grid all update automatically.

### Adding a blog post

Create a new file `content/posts/my-post.mdx` with a frontmatter block:

```mdx
---
title: "My Post Title"
date: "2026-07-20"
excerpt: "Short summary shown on the blog index."
tags: ["finance"]
---

Your **Markdown / MDX** content here.
```

It appears on `/blog` automatically (sorted newest-first) and gets its own page at `/blog/my-post`.

### Adding your photo

1. Drop the file in `public/images/` (a 4:5 portrait, ~800×1000px, works best).
2. In [`content/site.ts`](content/site.ts), set `photo: "/images/your-photo.jpg"` and update `photoAlt`.

---

## Design tokens

Colors and fonts are defined once in the `@theme` block of [`app/globals.css`](app/globals.css) (Tailwind v4 is CSS-first — there's no `tailwind.config.js`). Each token becomes a utility class:

- `bg-forest`, `text-forest-600`, `border-forest-800` — forest greens
- `text-brass`, `text-brass-600` — brass/gold accents (`brass-600` is contrast-safe for text)
- `bg-cream`, `bg-cream-100` — backgrounds/surfaces
- `text-ink`, `text-ink-500` — body / muted text
- `font-serif` (Cormorant Garamond) — headings
- `font-sans` (Inter) — body

Change a value in `@theme` and it propagates everywhere.

---

## Project structure

```
app/                 # routes (App Router)
  layout.tsx         # fonts, nav, footer, metadata
  page.tsx           # home = Hero + Projects
  blog/              # blog index + [slug] post template
  photos/            # STUB page
  reading/           # STUB page
components/          # presentational components (nav, hero, cards, ui primitives)
content/             # ← all editable content (site.ts, projects.ts, posts/*.mdx)
lib/                 # types + build-time helpers (posts, date formatting)
public/              # images, placeholders
```

## Stubbed / future sections

`Photos` and `Reading` are intentional placeholders (see `app/photos` and `app/reading`). Each has a `TODO` comment describing how to flesh it out. To add another future section: add a page under `app/`, a nav entry in `content/site.ts`, and a content file in `content/`.

## TODOs before going live

Search the codebase for `TODO` — the main ones:

- Replace the placeholder photo (`content/site.ts` → `photo`).
- Fill in real project descriptions, tags, thumbnails, and links (`content/projects.ts`).
- Update social links and email (`content/site.ts`).
- Set your real domain in `content/site.ts` → `url` (used for SEO/Open Graph).
- Write real blog posts (replace `content/posts/hello-world.mdx`).

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset auto-detects **Next.js** — no settings to change. Click **Deploy**.

Every push to your main branch redeploys automatically. (Alternatively: `npm i -g vercel && vercel`.)
