import localFont from "next/font/local";

/**
 * Source Serif 4 (Adobe, SIL OFL) — variable in weight (400–700) and optical
 * size, so captions, text and display headings each get a cut drawn for
 * their size. Files are subset from Adobe's release with every OpenType
 * feature kept: small caps, old-style & lining figures, superiors.
 * (The npm/Google Fonts builds strip smcp and onum, which this design needs.)
 */
export const serif = localFont({
  src: [
    { path: "./fonts/SourceSerif4-Roman.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/SourceSerif4-Italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  // Metric-matched fallback face so the swap from Times doesn't reflow the text.
  adjustFontFallback: "Times New Roman",
  fallback: ["Iowan Old Style", "Palatino", "Georgia", "serif"],
});

/** Source Code Pro — Source Serif's companion. Only fetched on pages with code. */
export const mono = localFont({
  src: [{ path: "./fonts/SourceCodePro-Upright.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-mono",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
});
