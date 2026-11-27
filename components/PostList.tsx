import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/format";

/** `headingLevel` keeps the document outline valid (h1 → h2 → h3) wherever the list is used. */
export function PostList({ posts, headingLevel = 2 }: { posts: PostMeta[]; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  if (posts.length === 0) {
    return <p>Nothing here yet.</p>;
  }
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <article>
            <Heading>
              <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
            </Heading>
            <p className="meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            {post.excerpt && <p className="excerpt">{post.excerpt}</p>}
          </article>
        </li>
      ))}
    </ul>
  );
}
