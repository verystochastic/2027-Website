import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/PostList";
import { getAllTags, getPostsByTag, tagSlug } from "@/lib/posts";

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag: tagSlug(tag) }));
}

/** URL segment → original tag (segments are slugified, tags may contain spaces). */
function resolveTag(segment: string) {
  return getAllTags().find(({ tag }) => tagSlug(tag) === segment)?.tag ?? segment;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag: segment } = await params;
  const tag = resolveTag(segment);
  return {
    title: `On ${tag}`,
    description: `Writing about ${tag}.`,
    alternates: { canonical: `/blog/tags/${segment}/` },
  };
}

export default async function TagPage({ params }: Props) {
  const { tag: segment } = await params;
  const tag = resolveTag(segment);
  const posts = getPostsByTag(tag);

  return (
    <>
      <header className="page-header">
        <p className="meta">
          <Link href="/blog/">Writing</Link>
        </p>
        <h1>
          On <span className="smallcaps-mixed">{tag}</span>
        </h1>
        <p className="meta">
          {posts.length} {posts.length === 1 ? "piece" : "pieces"}
        </p>
      </header>
      <PostList posts={posts} />
    </>
  );
}
