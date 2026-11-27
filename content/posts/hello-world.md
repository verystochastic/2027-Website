---
title: Hello, world
date: 2026-09-14
excerpt: Why this site exists, and why it’s just a folder of Markdown files.
tags: [meta, systems]
---

Every developer eventually builds a blog, writes one post about building the
blog, and then never writes again. This is that post. Let’s see about the
second part.

A personal site is a small system, and like any system its behaviour comes
from its structure. If publishing takes a database, a CMS and a deploy
pipeline, the feedback loop between “I had a thought” and “it’s online” is long,
and long loops quietly stop running. So the structure here is deliberately
short: write a file, push, done.

## Why static

This site is a folder of Markdown files turned into HTML at build time. There’s
no database, no server, and nothing to patch at two in the morning. The whole
thing is a few hundred kilobytes sitting on a CDN.

That buys a few things:

1. **It’s free.** Cloudflare Pages hosts static files at no cost.
2. **It’s fast.** Every page is pre-rendered; nothing is computed per request.
3. **It’s durable.** If the tooling rots, the posts are still plain text.[^1]

## Writing a post

A post is a file in `content/posts/` with a little frontmatter on top:

```md
---
title: My new post
date: 2026-11-27
excerpt: One sentence that shows up in the post list.
tags: [rust]
---

Write Markdown here.
```

Rebuild, and it appears. That’s the entire CMS.

[^1]: Plain text is the stock in this system; everything else -- the framework,
    the styles, the host -- is flow, and replaceable.
