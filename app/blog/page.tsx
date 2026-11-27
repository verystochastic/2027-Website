import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import { getAllTags, getPostsByYear } from "@/lib/posts";
import { TagList } from "@/components/TagList";

export const metadata: Metadata = {
  title: "Writing",
  description: "Everything I’ve written, newest first.",
  alternates: { canonical: "/blog/" },
  openGraph: { url: "/blog/", title: "Writing" },
};

export default function BlogIndexPage() {
  const years = getPostsByYear();
  const tags = getAllTags();

  return (
    <>
      <header className="page-header">
        <h1>Writing</h1>
        {tags.length > 0 && (
          <div className="meta topics">
            Topics: <TagList tags={tags.map((t) => t.tag)} />
          </div>
        )}
      </header>

      {years.map(({ year, posts }) => (
        <section key={year} className="archive-year" aria-labelledby={`y${year}`}>
          <h2 id={`y${year}`}>{year}</h2>
          <ul className="post-list">
            {posts.map((post) => (
              <li key={post.slug}>
                <article>
                  <h3>
                    <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                  </h3>
                  <p className="meta">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </p>
                  {post.excerpt && <p className="excerpt">{post.excerpt}</p>}
                </article>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
