/**
 * Typographic clean-up for short plain strings (titles, excerpts, captions)
 * that don't pass through the Markdown pipeline: straight quotes → curly,
 * `--` → en dash, `---` → em dash, `...` → ellipsis.
 */
import { retext } from "retext";
import retextSmartypants from "retext-smartypants";

export const smartypantsOptions = { dashes: "oldschool" } as const;

const processor = retext().use(retextSmartypants, smartypantsOptions);

export function smarten(text: string): string {
  return String(processor.processSync(text));
}
