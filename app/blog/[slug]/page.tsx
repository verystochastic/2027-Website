import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { TagList } from "@/components/TagList";
import { formatDate } from "@/lib/format";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Static export: every post page is generated at build time; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.excerpt || undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt || undefined,
      siteName: site.name,
      publishedTime: post.date,
      authors: [site.name],
      tags: post.tags,
      images: post.coverImage ? [{ url: post.coverImage, alt: post.coverAlt }] : undefined,
    },
    twitter: { card: post.coverImage ? "summary_large_image" : "summary", title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="grid">
      <header className="page-header">
        <h1>{post.title}</h1>
        <div className="meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.tags.length > 0 && (
            <>
              {" · "}
              <TagList tags={post.tags} />
            </>
          )}
        </div>
      </header>

      {post.coverImage && (
        <Photo src={post.coverImage} alt={post.coverAlt ?? ""} caption={post.coverCaption} className="post-cover wide" priority />
      )}

      {/* HTML was produced at build time from Markdown in content/posts (raw HTML stripped). */}
      <div className="prose opening grid" dangerouslySetInnerHTML={{ __html: post.html }} />

      <footer className="post-footer">
        <Link href="/blog/">← All writing</Link>
      </footer>
    </article>
  );
}
