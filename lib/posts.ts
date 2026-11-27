/**
 * Build-time content pipeline: reads Markdown from content/posts, parses
 * frontmatter with gray-matter, and renders to HTML with remark/rehype.
 *
 * Everything here runs only during `next build` (and `next dev`); none of it
 * ships to the browser.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown } from "./markdown";
import { smarten } from "./typography";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  /** ISO date string, YYYY-MM-DD */
  date: string;
  excerpt: string;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  coverCaption?: string;
};

export type Post = PostMeta & { html: string };

/** Filename (minus extension) becomes the URL slug: hello-world.md → /blog/hello-world/ */
function slugFromFile(file: string) {
  return file.replace(/\.mdx?$/, "");
}

function listPostFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));
}

/**
 * gray-matter (via js-yaml) turns unquoted `date: 2026-01-05` into a Date
 * object; normalise both forms to a YYYY-MM-DD string.
 */
function normaliseDate(value: unknown, file: string): string {
  const d = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(d.getTime())) {
    throw new Error(`[posts] ${file}: invalid or missing "date" in frontmatter`);
  }
  return d.toISOString().slice(0, 10);
}

function readPost(file: string): { meta: PostMeta; body: string; draft: boolean } {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);

  if (typeof data.title !== "string" || !data.title.trim()) {
    throw new Error(`[posts] ${file}: missing "title" in frontmatter`);
  }

  const excerpt = data.excerpt ?? data.description;
  const tags = Array.isArray(data.tags) ? data.tags.map((t: unknown) => String(t).trim().toLowerCase()) : [];

  return {
    meta: {
      slug: slugFromFile(file),
      title: smarten(data.title.trim()),
      date: normaliseDate(data.date, file),
      excerpt: typeof excerpt === "string" ? smarten(excerpt.trim()) : "",
      tags,
      coverImage: typeof data.coverImage === "string" ? data.coverImage : undefined,
      coverAlt: typeof data.coverAlt === "string" ? data.coverAlt : undefined,
      coverCaption: typeof data.coverCaption === "string" ? smarten(data.coverCaption) : undefined,
    },
    body: content,
    draft: data.draft === true,
  };
}

/** All published posts (drafts excluded), newest first. */
export function getAllPosts(): PostMeta[] {
  return listPostFiles()
    .map(readPost)
    .filter((p) => !p.draft)
    .map((p) => p.meta)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

/** Returns null for unknown slugs and drafts. */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const file = listPostFiles().find((f) => slugFromFile(f) === slug);
  if (!file) return null;
  const { meta, body, draft } = readPost(file);
  if (draft) return null;
  return { ...meta, html: await renderMarkdown(body) };
}

/** Tag → number of posts, sorted alphabetically. */
export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of getAllPosts()) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => a.tag.localeCompare(b.tag));
}

/** Posts grouped by year, newest year first — for the archive page. */
export function getPostsByYear(): { year: string; posts: PostMeta[] }[] {
  const groups = new Map<string, PostMeta[]>();
  for (const p of getAllPosts()) {
    const y = p.date.slice(0, 4);
    groups.set(y, [...(groups.get(y) ?? []), p]);
  }
  return [...groups].map(([year, posts]) => ({ year, posts }));
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

/** Tags are lowercased; turn them into URL-safe path segments. */
export function tagSlug(tag: string) {
  return tag.replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
