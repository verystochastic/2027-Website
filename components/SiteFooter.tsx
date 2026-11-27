import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer grid">
      <div className="bar">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="inline-list">
          {site.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} rel="me noopener">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
