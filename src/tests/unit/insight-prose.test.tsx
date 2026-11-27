import { renderToStaticMarkup } from "react-dom/server";
import type { PortableTextBlock } from "next-sanity";
import { expect, it } from "vitest";
import { InsightProse } from "@/components/InsightProse";

function block(text: string, style = "normal"): PortableTextBlock {
  return {
    _type: "block",
    style,
    children: [{ _type: "span", text, marks: [] }],
  };
}

it("renders article headings, jump links, lists and safe editorial links", () => {
  const annotated = (href: string, text: string): PortableTextBlock => ({
    _type: "block",
    markDefs: [{ _type: "link", _key: "a", href }],
    children: [{ _type: "span", text, marks: ["a"] }],
  });
  const html = renderToStaticMarkup(
    <InsightProse blocks={[
      ...["The brief", "Compare the roles", "Hand over decisions", "Interview", "Benchmarks"]
        .map((heading) => block(heading, "h2")),
      block("Account Director", "h3"),
      { ...block("Who owns the scope?"), listItem: "bullet", level: 1 },
      annotated("/insights/salary-guide#agency", "Agency benchmarks"),
      annotated("javascript:alert(1)", "Unlinked text"),
    ]} />,
  );
  expect(html).toContain('aria-label="In this article"');
  expect(html).toContain('href="#insight-2-compare-the-roles"');
  expect(html).toContain('id="insight-2-compare-the-roles"');
  expect(html).toMatch(/<h3[^>]*>Account Director<\/h3>/);
  expect(html).toMatch(/<ul[^>]*><li>Who owns the scope\?<\/li><\/ul>/);
  expect(html).toContain('href="/insights/salary-guide#agency"');
  expect(html).toContain("Unlinked text");
  expect(html).not.toContain("javascript:");
});
