/**
 * Site-wide settings. Edit these instead of using environment variables —
 * the build must not require any secrets or env config.
 */
export const site = {
  name: "Scott",
  title: "Scott",
  // TODO(Scott): placeholder copy – rewrite in your own words.
  tagline: "Technology, nature, and the systems that connect them.",
  description: "Scott writes about software, statistics, and systems thinking.",
  bio: "I build software and think in systems – feedback loops, stocks and flows, the way small parts add up to a whole. This is where I write about technology, with photographs of the older systems I find outside.",
  // Used for absolute URLs in Open Graph tags, sitemap.xml and robots.txt.
  // Change this to your real domain (or the *.pages.dev URL) before deploying.
  url: "https://verystochastic.pages.dev",
  locale: "en_GB",
  links: [
    { label: "GitHub", href: "https://github.com/verystochastic" },
    // TODO(Scott): replace with your LinkedIn profile URL.
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  nav: [
    { label: "Writing", href: "/blog/" },
    { label: "About", href: "/about/" },
  ],
  /**
   * Optional photograph shown on the home page, set wider than the text.
   * Put the file in public/photos/ and reference it as "/photos/…".
   * Set to null to show none.
   */
  hero: null as null | { src: string; alt: string; caption?: string },
} as const;
