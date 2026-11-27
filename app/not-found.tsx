import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false },
};

// Exported as out/404.html, which Cloudflare Pages serves automatically for missing paths.
export default function NotFound() {
  return (
    <section className="not-found">
      <p className="label">Error 404</p>
      <h1>Nothing grows here</h1>
      <p>The page you were looking for doesn’t exist, or it has moved.</p>
      <nav className="meta" aria-label="Suggestions">
        <ul className="inline-list">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/blog/">Writing</Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}
