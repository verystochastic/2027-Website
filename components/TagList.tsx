import Link from "next/link";
import { tagSlug } from "@/lib/posts";

/** Tags as an inline, dot-separated list — set in small caps by the parent `.meta`. */
export function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="inline-list" aria-label="Tags">
      {tags.map((tag) => (
        <li key={tag}>
          <Link href={`/blog/tags/${tagSlug(tag)}/`}>{tag}</Link>
        </li>
      ))}
    </ul>
  );
}
