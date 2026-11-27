import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown } from "@/lib/markdown";
import { smarten } from "@/lib/typography";

/** About page content lives in content/about.md so it can be edited like a post. */
async function getAbout() {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", "about.md"), "utf8");
  const { data, content } = matter(raw);
  return {
    title: typeof data.title === "string" ? smarten(data.title) : "About",
    description: typeof data.description === "string" ? smarten(data.description) : undefined,
    html: await renderMarkdown(content),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getAbout();
  return { title, description, alternates: { canonical: "/about/" }, openGraph: { url: "/about/", title } };
}

export default async function AboutPage() {
  const { title, description, html } = await getAbout();
  return (
    <article className="grid">
      <header className="page-header">
        <h1>{title}</h1>
        {description && <p className="dek">{description}</p>}
      </header>
      <div className="prose grid" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
