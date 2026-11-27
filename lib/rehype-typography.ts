/**
 * Two small rehype plugins that do typographic work a stylesheet can't.
 */
import type { Element, ElementContent, Root, Text } from "hast";
import { visit, SKIP } from "unist-util-visit";
import { localImageSize } from "./images";

const NO_CAPS = new Set(["code", "pre", "kbd", "samp", "script", "style", "svg"]);
// Runs of two or more capitals/digits starting with a capital: HTML, SPC, UTF8.
// A trailing plural "s" stays lowercase and outside the span (APIs → API + s).
const ACRONYM = /\b([A-Z][A-Z0-9]+)(?=s?\b)/g;

/**
 * Wrap acronyms in <abbr class="caps"> so they're set in letterspaced
 * small caps (Bringhurst 3.2.2) instead of shouting full-size capitals.
 */
export function rehypeSmallCapsAcronyms() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (NO_CAPS.has(node.tagName)) return SKIP;
      if (node.tagName === "abbr") return SKIP;
      node.children = node.children.flatMap((child): ElementContent[] => {
        if (child.type !== "text" || !ACRONYM.test(child.value)) return [child];
        ACRONYM.lastIndex = 0;
        const out: ElementContent[] = [];
        let last = 0;
        for (const m of child.value.matchAll(ACRONYM)) {
          if (m.index > last) out.push({ type: "text", value: child.value.slice(last, m.index) } as Text);
          out.push({
            type: "element",
            tagName: "abbr",
            properties: { className: ["caps"] },
            children: [{ type: "text", value: m[1] }],
          });
          last = m.index + m[1].length;
        }
        if (last < child.value.length) out.push({ type: "text", value: child.value.slice(last) });
        return out;
      });
    });
  };
}

/**
 * A paragraph containing only an image becomes a <figure>. The image title
 * (`![alt](src "caption")`) becomes the <figcaption>. Figures are set wider
 * than the text column. Local images get intrinsic width/height.
 */
export function rehypeFigures() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName !== "p" || !parent || index === undefined) return;
      const kids = node.children.filter((c) => !(c.type === "text" && !c.value.trim()));
      const img = kids[0];
      if (kids.length !== 1 || img.type !== "element" || img.tagName !== "img") return;

      const { title, src } = img.properties;
      const size = typeof src === "string" ? localImageSize(src) : null;
      img.properties = {
        ...img.properties,
        title: undefined,
        loading: "lazy",
        decoding: "async",
        ...(size ?? {}),
      };
      const figure: Element = {
        type: "element",
        tagName: "figure",
        properties: { className: ["figure"] },
        children: [img],
      };
      if (typeof title === "string" && title) {
        figure.children.push({ type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: title }] });
      }
      parent.children[index] = figure;
    });
  };
}
