import { getPublicInsights } from "@/lib/public-content";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const xmlText = (value: string) =>
  value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export async function GET() {
  const publishedInsights = (await getPublicInsights())
    .filter((insight) => insight.status === "published" && !insight.noIndex)
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  const items = publishedInsights
    .map((insight) => {
      const url = xmlText(absoluteUrl(`/insights/${encodeURIComponent(insight.slug)}`));
      const pubDate = new Date(insight.publishedDate);
      return `
        <item>
          <title>${xmlText(insight.title)}</title>
          <description>${xmlText(insight.excerpt)}</description>
          <link>${url}</link>
          <guid>${url}</guid>
          ${Number.isNaN(pubDate.getTime()) ? "" : `<pubDate>${pubDate.toUTCString()}</pubDate>`}
        </item>
      `;
    })
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
      <rss version="2.0">
        <channel>
          <title>${xmlText(siteConfig.name)} Insights</title>
          <description>${xmlText(siteConfig.defaultDescription)}</description>
          <link>${xmlText(siteConfig.url)}</link>
          ${items}
        </channel>
      </rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8"
      }
    }
  );
}
