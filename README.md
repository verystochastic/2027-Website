# Scott — personal site & writing

A fully static personal site: **Next.js (App Router) + TypeScript**, one hand-written
stylesheet, and Markdown. Posts are compiled to HTML at build time. There's no database,
no server runtime, no CSS framework and no API routes. `npm run build` writes plain files
to `out/` for **Cloudflare Pages** (free tier, $0/month).

The design brief is a quiet, typographically careful site where photographs of nature
balance writing about technology. Systems thinking is the thread that runs through it.
Typography follows Robert Bringhurst's *The Elements of Typographic Style*; see
[Typography](#typography).

## Quick start

Requires **Node 22** (see `.nvmrc`; Next.js 16 needs ≥ 20.9).

```bash
npm install
npm run dev        # http://localhost:3000, hot reload
```

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                                           |
| `npm run build`   | Static export to `out/`                                              |
| `npm run preview` | Serve `out/` on http://localhost:3000, with gzip, caching and 404.html like Cloudflare |
| `npm run lint`    | Type-check (`tsc --noEmit`)                                          |

`out/` is self-contained and works offline on any static server, e.g.
`python3 -m http.server -d out 8000`.

## Writing a post

Create a file in `content/posts/`. **The filename becomes the URL**:
`content/posts/my-new-post.md` → `/blog/my-new-post/`.

```md
---
title: My new post                    # required
date: 2026-11-27                      # required, YYYY-MM-DD
excerpt: One-line summary.            # lists + meta description (`description` also works)
tags: [rust, systems]                 # optional; each tag gets /blog/tags/<tag>/
coverImage: /photos/fjord.jpg         # optional photograph above the text
coverAlt: Fog lifting off a fjord     # describe the photo for screen readers
coverCaption: Sognefjord, October.    # optional caption, set in italic
draft: true                           # optional; excluded from the build
---

Markdown body.
```

Rebuild (or save while `npm run dev` runs) and the post appears on the home page, the
archive, its tag pages and `sitemap.xml`. A missing `title` or invalid `date` fails the
build with the filename in the message.

### Typographic conveniences

Write plain ASCII. The build sets it properly:

| You type                      | You get                                          |
| ----------------------------- | ------------------------------------------------ |
| `"quotes"` and `it's`         | “quotes” and it’s                                |
| `1990--2000`, `word -- word`  | en dash: 1990–2000, word – word (Bringhurst's preferred dash) |
| `---`                         | em dash —                                        |
| `...`                         | ellipsis …                                       |
| `HTML`, `SPC`, `APIs`         | letterspaced small caps (applied automatically)  |
| `text[^1]` + `[^1]: Note.`    | superior-figure note reference + footnote        |
| `* * *` on its own line       | a section break (three spaced asterisks)         |

Code spans and code blocks are never altered. Raw HTML in Markdown is stripped, so a post
can't inject scripts.

### Photographs

Put images in `public/photos/` and reference them from the site root:

```md
![Lichen on granite, close up](/photos/lichen.jpg "Lichen: a fungus and an alga, running one system.")
```

An image on its own line becomes a `<figure>` set **wider than the text column**. Its
title (the quoted part) becomes the caption. Width and height are read from the file at
build time, so photos never shift the layout as they load. Export photos at about 2000 px
on the long edge, as JPEG or WebP at quality ~80. There's no image optimiser in a static
export, so resize before committing.

For a photograph on the home page, set `hero` in `lib/site.ts`:

```ts
hero: { src: "/photos/forest.jpg", alt: "…", caption: "…" },
```

The About page comes from `content/about.md`.

## Configuration

`lib/site.ts` holds the name, tagline, bio, links, nav, home-page photograph and the
**production URL**. No environment variables are needed. Set `site.url` to the real
domain (or `*.pages.dev` URL) before deploying. It's used for canonical URLs, Open Graph,
`sitemap.xml` and `robots.txt`. Placeholder copy is marked `TODO(Scott)`.

## Typography

Everything lives in two files. `app/typography.css` is the type system: tokens, text,
prose. `app/site.css` covers colour, the page grid and site furniture. The principles,
with section numbers from *The Elements of Typographic Style*:

- **One system, tuned together (ch. 2).** The size, leading, measure and scale are all
  defined as tokens at the top of `typography.css`. Adjust the tokens, not individual
  elements.
- **Text size.** The root font size *is* the text size: 17 px on phones, scaling smoothly
  to 19 px. So `1rem` is one text em throughout.
- **Measure (2.1.2): 66 characters.** Computed from Source Serif 4's own glyph widths,
  weighted by English letter frequency: 66 average characters ≈ 30 em. Checked in the
  browser at about 68 characters per line.
- **Leading and vertical rhythm (2.2).** Leading is 1.5. Every vertical space in running
  text is a multiple of one line (`--line`), and each heading's total footprint is a whole
  number of lines, so text stays on a baseline grid.
- **Classical scale (8.1).** Sizes come from the classical scale 9 · 10 · 11 · 12 · 14 ·
  16 · 24 · 36, relative to 12 = text: notes and captions at 10, h3 at 14, h2 at 16, post
  titles at 24, the home-page name at 36. Hierarchy also comes from italic, small caps
  and space, not only size.
- **Paragraphs (2.3.1).** Paragraphs are separated by one full line of space and are
  not indented (one or the other, never both). Because the space is a whole line, the
  text stays on its baseline grid. A post opens with a small-caps first line (4.2.2).
- **Ragged right with careful hyphenation (2.1.3, 2.4).** Text is flush left. Hyphenation
  only breaks words of 7+ letters, with 3+ letters each side of the break. On phones, where
  the measure drops to about 40 characters, hyphenation is off and `text-wrap: pretty`
  evens the rag. Headings are never hyphenated and are `text-wrap: balance`d.
- **True small caps and figures (3.2).** Old-style figures in running text, lining
  tabular figures in tables. Acronyms in small caps, letterspaced 6%. Superior figures
  for note references. Faux bold, italic and small caps are disabled
  (`font-synthesis: none`).
- **Letterspacing (2.1.6).** Only capitals and small caps are letterspaced; lowercase
  never is.
- **Tables (4.4).** Horizontal rules only, heavier at top and bottom. Small-caps column
  heads.
- **Footnotes (4.3).** Set at 10/12 size on tighter leading below a hairline.
- **Furniture.** Navigation, dates, tags and labels are set in letterspaced small caps of
  the text face, never grey sans-serif.
- **Colour.** Warm paper (`#fbfaf6`) and near-black ink (`#1d1c19`) instead of pure
  white/black. One accent, a spruce green, used only for link underlines and focus. Dark
  mode follows the OS, with a toggle in the header. A tiny inline script applies the
  theme before first paint, with no library involved.

### Fonts

**Source Serif 4** for text and headings, with **Source Code Pro** (its companion) for
code. Both are by Adobe under the SIL Open Font License (licences in `app/fonts/`). They
are self-hosted, so the site works offline and makes no third-party requests.

Source Serif 4 is variable in weight and **optical size**, so captions, text and display
sizes each get a design drawn for that size. The usual npm/Google Fonts builds strip the
small caps (`smcp`, `c2sc`) and old-style figures (`onum`) this design relies on. The
files in `app/fonts/` were therefore made from Adobe's release with every OpenType feature
kept. To regenerate them (needs `pip install fonttools brotli`):

```bash
# from https://github.com/adobe-fonts/source-serif/tree/release/WOFF2/VAR
U="U+0000-00FF,U+0100-017F,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-0308,U+0327,U+2000-206F,U+2070-209F,U+20AC,U+2113,U+2116,U+2122,U+2190-2199,U+2212,U+2215,U+2219,U+221E,U+2248,U+2260,U+2264-2265,U+25CA,U+FB01-FB02"
fonttools varLib.instancer SourceSerif4Variable-Roman.ttf.woff2 wght=400:700 -o roman.ttf
pyftsubset roman.ttf --unicodes="$U" --layout-features='*' --flavor=woff2 \
  --no-hinting --desubroutinize --output-file=app/fonts/SourceSerif4-Roman.woff2
# repeat for the Italic; Source Code Pro needs only the pyftsubset step
```

The coverage is Latin, Latin-1 and Latin Extended-A, which includes Finnish and the
Nordic languages, plus punctuation and common symbols. Fonts are loaded with
`next/font/local`, which preloads them and generates a metric-matched fallback. Measured
layout shift is 0.

## Project layout

```
app/
  layout.tsx              root layout, metadata defaults, theme script
  fonts.ts, fonts/        self-hosted Source Serif 4 + Source Code Pro
  typography.css          the type system (tokens, text, prose)
  site.css                colour, page grid, header/footer, lists
  page.tsx                home: intro, optional photograph, recent writing
  blog/page.tsx           archive grouped by year, topics
  blog/[slug]/page.tsx    post (generateStaticParams, Open Graph)
  blog/tags/[tag]/page.tsx
  about/page.tsx          renders content/about.md
  not-found.tsx           exported as out/404.html
  sitemap.ts, robots.ts   generated at build time
components/               header, footer, nav link, post list, tags, photo, theme toggle
content/posts/*.md, content/about.md
lib/posts.ts              getAllPosts(), getPostBySlug(), getAllSlugs(), tags, years
lib/markdown.ts           remark → rehype pipeline
lib/rehype-typography.ts  small caps for acronyms; image paragraphs → figures
lib/typography.ts         smart quotes/dashes for titles and excerpts
lib/images.ts             reads photo dimensions at build time
lib/site.ts               site settings
public/_headers           Cloudflare cache headers
scripts/serve.mjs         zero-dependency preview server
```

### Page grid

Pages use a named CSS grid with `full | wide | text | wide | full` columns. Text sits in
the single centred `text` column. Figures and code blocks step out to `wide`, and an
element with class `full` runs edge to edge. Elements are placed by class, so prose never
needs wrapper markup.

## Static export notes

`next.config.ts` sets:

- `output: "export"`: emit static files only.
- `trailingSlash: true`: emits `about/index.html`, so every route works on any static
  server.
- `images.unoptimized: true`: the `next/image` optimiser needs a server. Photos use a plain
  `<img>` with build-time dimensions.

Dynamic routes use `generateStaticParams` with `dynamicParams = false`. `sitemap.ts` and
`robots.ts` use `dynamic = "force-static"`. Don't add API routes, middleware, ISR /
`revalidate`, `cookies()`/`headers()` or server actions: they fail under
`output: "export"`.

## Deploying to Cloudflare Pages

1. Push this project to its own GitHub or GitLab repository.
2. Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, then pick
   the repository.
3. Build settings:

   | Setting                | Value                                       |
   | ---------------------- | ------------------------------------------- |
   | Framework preset       | `None` (or "Next.js (Static HTML Export)") |
   | Build command          | `npm run build`                             |
   | Build output directory | `out`                                       |
   | Root directory         | `/`                                         |

4. **Environment variables** (Production and Preview): `NODE_VERSION` = `22`. `.nvmrc`
   also says 22; nothing else is needed.
5. **Save and Deploy.** Pushes to the production branch redeploy, and pull requests get
   preview URLs.
6. (Optional) Add a custom domain, then update `site.url` in `lib/site.ts`.

### If the project was created as a Worker instead

Cloudflare's **Create** flow may create a Worker (Workers Builds) rather than a Pages
project. That works too, and static assets on Workers are free with unlimited requests.
Use build command `npm run build` and deploy command `npx wrangler deploy`.
`wrangler.jsonc` tells wrangler to upload `out/` as static assets, with `404.html` for
unknown paths and trailing-slash redirects. Without that file, `wrangler deploy` detects
Next.js and tries to add the OpenNext server adapter, which fails on a static export
(`ENOENT … pages-manifest.json`). The `name` in `wrangler.jsonc` must match the Worker's
name in the dashboard.

Don't choose the plain **"Next.js"** preset. It targets the `@cloudflare/next-on-pages`
server runtime, which this project doesn't use. Cloudflare serves `out/404.html` for
unknown paths and applies `public/_headers` automatically.

## Measured results

Lighthouse 12, against `npm run preview`:

| Page          | Profile | Performance | Accessibility | Best practices | SEO |
| ------------- | ------- | ----------- | ------------- | -------------- | --- |
| Home          | mobile  | 91          | 100           | 100            | 100 |
| Home          | desktop | 100         | 100           | 100            | 100 |
| Post          | mobile  | 92          | 100           | 100            | 100 |
| Post          | desktop | 100         | 100           | 100            | 100 |

Cumulative layout shift is 0 everywhere. Most of the mobile LCP is the ~280 KB of fonts on
Lighthouse's throttled 4G profile, the cost of real small caps and optical sizes.
