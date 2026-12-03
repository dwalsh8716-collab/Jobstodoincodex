import Link from "next/link";
import styles from "@/components/Editorial.module.css";
import { InsightCard } from "@/components/Cards";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { InsightProse } from "@/components/InsightProse";
import { LinkedInProfileLink } from "@/components/LinkedInProfileLink";
import { RichMediaBlock } from "@/components/RichMedia";
import { SchemaScript } from "@/components/SchemaScript";
import {
  getPublicInsight,
  getPublicInsights,
  getPublicServices,
} from "@/lib/public-content";
import { articleSchema, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

function orderBySlug<T extends { slug: string }>(items: T[], slugs: string[]) {
  const uniqueSlugs = Array.from(new Set(slugs));
  const ordered = uniqueSlugs
    .map((slug) => items.find((item) => item.slug === slug))
    .filter((item): item is T => Boolean(item));
  const remaining = items.filter((item) => !uniqueSlugs.includes(item.slug));
  return [...ordered, ...remaining];
}

export async function generateStaticParams() {
  const insights = await getPublicInsights();
  return insights
    .filter((insight) => insight.status === "published")
    .map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const insight = await getPublicInsight(slug);
  if (!insight || insight.status !== "published") return {};
  const metadata = createMetadata({
    title: insight.seoTitle,
    description: insight.metaDescription,
    path: `/insights/${insight.slug}`,
    noIndex: insight.noIndex,
  });
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article" as const,
      ...(insight.publishedDate ? { publishedTime: insight.publishedDate } : {}),
      ...(insight.updatedDate ? { modifiedTime: insight.updatedDate } : {}),
    },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = await getPublicInsight(slug);
  if (!insight || insight.status !== "published") notFound();

  const [services, insights] = await Promise.all([
    getPublicServices(),
    getPublicInsights(),
  ]);
  const relatedServices = orderBySlug(
    services.filter((service) =>
      insight.relatedServiceSlugs.includes(service.slug),
    ),
    insight.relatedServiceSlugs,
  );
  const relatedInsights = orderBySlug(
    insights.filter(
      (item) =>
        item.status === "published" &&
        !item.noIndex &&
        item.slug !== insight.slug && insight.relatedInsightSlugs.includes(item.slug),
    ),
    insight.relatedInsightSlugs,
  ).slice(0, 3);
  const isDavidAuthored = insight.author
    .trim()
    .toLowerCase() === siteConfig.founder.toLowerCase();

  return (
    <div className={styles.page}>
      <Breadcrumbs
        items={[
          { name: "Insights", href: "/insights" },
          { name: insight.title, href: `/insights/${insight.slug}` },
        ]}
      />
      <article>
        <section className={`section dark ${insight.portableBody ? styles.insightHero : ""}`}>
          <div className="container section-heading">
            <p className="eyebrow">
              {insight.cardCategory || insight.category}
            </p>
            <h1>{insight.title}</h1>
            <p className="lede">{insight.excerpt}</p>
            <p className="meta">
              {isDavidAuthored ? (
                <>By <Link href="/about-david-walsh">David Walsh</Link>, Founder, Essential Resourcing</>
              ) : (
                <>By {insight.author}</>
              )} · Published {insight.publishedDate}
              {insight.updatedDate !== insight.publishedDate ? ` · Updated ${insight.updatedDate}` : ""}
              {" · "}{insight.readingTime}
            </p>
            {isDavidAuthored ? (
              <LinkedInProfileLink
                label="Connect with David on LinkedIn"
                location="author_bio"
                profileType="author"
              />
            ) : null}
          </div>
        </section>
        <section className="section surface">
          <div className={`container ${styles.reading}`}>
            <div className="article-body">
              {insight.portableBody ? (
                <InsightProse blocks={insight.portableBody} />
              ) : insight.body.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.content.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
              {insight.slug === "the-job-title-isnt-the-brief-senior-marketing-hire" && (
                <>
                  <section id="in-house-hiring-brief">
                    <p className="eyebrow">Illustrative hiring brief · In-house</p>
                    <h2>Marketing Manager or Head of Marketing?</h2>
                    <p>Sales wants more leads. Product wants a launch. The founder wants to try a new market. The budget covers one. If the founder sets the priority and the team needs someone to deliver it, I’d brief a Marketing Manager.</p>
                    <p>Here the founder wants the hire to choose the audience, move spend between channels and defend the decision at the board meeting. That’s a Head of Marketing brief. Give them the authority to go with the title.</p>
                    <p><strong>At interview I’d ask:</strong> “Talk me through a budget you moved. What stopped getting funded, who disagreed and how did you know you’d made the right call?”</p>
                    <a className="text-link" href="/hiring-briefs/Marketing-Manager-or-Head-of-Marketing.pdf" download>Download the in-house brief and its 90-day test (PDF)</a>
                  </section>
                  <section id="agency-hiring-brief">
                    <p className="eyebrow">Illustrative hiring brief · Agency</p>
                    <h2>Account Director or Client Services Director?</h2>
                    <p>A client wants another round of creative on Friday. One account lead absorbs it, one quotes for it and one rings the MD. The original brief asks for an Account Director to take pressure off the founder.</p>
                    <p>I’d ask the MD: “If I find you someone brilliant to run your biggest account, who sorts this out on the other two?” Here the gap is across the agency. Give a Client Services Director responsibility for coaching the account leads and agreeing how they handle scope, fees and staffing with Finance and Creative.</p>
                    <p><strong>At interview I’d ask:</strong> “Tell me about a fee conversation an account lead handled after you coached them. What could they decide for themselves the next time?”</p>
                    <a className="text-link" href="/hiring-briefs/Account-Director-or-Client-Services-Director.pdf" download>Download the agency brief and its 90-day test (PDF)</a>
                  </section>
                </>
              )}
              {insight.pullQuote ? (
                <blockquote className="pull-quote">
                  {insight.pullQuote}
                </blockquote>
              ) : null}
            </div>
            <aside className={styles.relatedService}>
              {insight.media ? <RichMediaBlock media={insight.media} /> : null}
              {relatedServices.length ? <div>
                <p className="eyebrow">Related service</p>
                <div className="grid">
                  {relatedServices.slice(0, 1).map((service) => (
                    <Link
                      className="text-link"
                      href={`/services/${service.slug}`}
                      key={service.slug}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div> : null}
              <div>
                <Link
                  className="text-link"
                  href="/how-essential-resourcing-works"
                >
                  See the search and assessment process
                </Link>
              </div>
              {insight.slug === "media-agency-strategy-planning-recruitment-manchester" ? (
                <div>
                  <Link className="text-link" href="/insights/manchester-north-west-marketing-salary-guide-2026">
                    View the Manchester &amp; North West salary guide
                  </Link>
                </div>
              ) : null}
            </aside>
          </div>
        </section>
      </article>
      <FAQAccordion faqs={insight.faqs} />
      {relatedInsights.length ? <section className="section"><div className="container"><h2>Related insights</h2><div className={styles.cards}>{relatedInsights.map((item) => <InsightCard editorial key={item.slug} insight={item} />)}</div></div></section> : null}
      <CTASection
        title={
          insight.ctaHeading || "Need this thinking applied to a real brief?"
        }
        text={insight.ctaText}
        whatsAppIntent="hiring"
        whatsAppLabel="Message David on WhatsApp"
      />
      <SchemaScript data={articleSchema(insight)} />
    </div>
  );
}
