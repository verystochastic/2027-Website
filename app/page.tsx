import Link from "next/link";
import { Photo } from "@/components/Photo";
import { PostList } from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

const RECENT_COUNT = 5;

export default function HomePage() {
  const posts = getAllPosts().slice(0, RECENT_COUNT);
  const hero = site.hero;

  return (
    <>
      <section className="intro" aria-labelledby="intro-title">
        <h1 id="intro-title">{site.name}</h1>
        <p className="tagline">{site.tagline}</p>
        <p className="bio">{site.bio}</p>
        <ul className="links inline-list">
          {site.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} rel="me noopener">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/about/">About</Link>
          </li>
        </ul>
      </section>

      {hero && <Photo {...hero} className="hero wide" priority />}

      <section className="section" aria-labelledby="recent">
        <div className="section-head">
          <h2 id="recent" className="label">
            Recent writing
          </h2>
          <Link href="/blog/">All writing</Link>
        </div>
        <PostList posts={posts} headingLevel={3} />
      </section>
    </>
  );
}
