import { describe, expect, it, vi } from "vitest";
import { GET } from "../../../app/rss.xml/route";

vi.mock("@/lib/public-content", () => {
  const article = { title: "Hiring & pay", excerpt: "A useful <starting point>.", publishedDate: "2026-11-27" };
  return {
    getPublicInsights: async () => [
      { ...article, slug: "older", status: "published", publishedDate: "2026-11-26" },
      { ...article, slug: "new-from-sanity", status: "published" },
      { ...article, slug: "unpublished", status: "draft" },
      { ...article, slug: "not-indexed", status: "published", noIndex: true },
    ],
  };
});

describe("Insights RSS", () => {
  it("lists new public CMS entries first and safely escapes editorial copy", async () => {
    const response = await GET();
    const xml = await response.text();
    expect(response.headers.get("content-type")).toContain("application/rss+xml");
    expect(xml).toContain("<title>Hiring &amp; pay</title>");
    expect(xml).toContain("A useful &lt;starting point&gt;.");
    expect(xml).toContain("/insights/new-from-sanity</link>");
    expect(xml.indexOf("/insights/new-from-sanity")).toBeLessThan(xml.indexOf("/insights/older"));
    expect(xml).not.toMatch(/unpublished|not-indexed/);
  });
});
