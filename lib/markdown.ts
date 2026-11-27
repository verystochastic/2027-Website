import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkSmartypants from "remark-smartypants";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeStringify from "rehype-stringify";
import { smartypantsOptions } from "./typography";
import { rehypeFigures, rehypeSmallCapsAcronyms } from "./rehype-typography";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm) // tables, footnotes, task lists, strikethrough, autolinks
  .use(remarkSmartypants, smartypantsOptions) // “curly quotes”, en/em dashes, ellipses (never inside code)
  .use(remarkRehype, { footnoteLabel: "Notes", footnoteBackLabel: "Back to text" })
  .use(rehypeFigures)
  .use(rehypeSmallCapsAcronyms)
  .use(rehypeSlug) // id="" on headings
  .use(rehypeAutolinkHeadings, { behavior: "wrap" })
  .use(rehypeStringify);

/**
 * Markdown → HTML string. Raw HTML inside Markdown is dropped (remark-rehype's
 * default), so post content can't inject scripts.
 */
export async function renderMarkdown(md: string): Promise<string> {
  return String(await processor.process(md));
}
