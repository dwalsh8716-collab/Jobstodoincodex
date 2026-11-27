import Link from "next/link";
import {
  PortableText,
  toPlainText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "next-sanity";
import styles from "./Editorial.module.css";

const components: PortableTextComponents = {
  block: { h3: ({ children }) => <h3 className={styles.roleHeading}>{children}</h3> },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      if (/^\/(?![/\\])/.test(href)) return <Link href={href}>{children}</Link>;
      if (href.startsWith("#") || /^https?:\/\//i.test(href)) {
        return <a href={href}>{children}</a>;
      }
      return <>{children}</>;
    },
  },
  list: {
    bullet: ({ children }) => <ul className={styles.proseList}>{children}</ul>,
    number: ({ children }) => <ol className={styles.proseList}>{children}</ol>,
  },
};

export function InsightProse({ blocks }: { blocks: PortableTextBlock[] }) {
  const sections: { id?: string; heading?: string; blocks: PortableTextBlock[] }[] = [
    { blocks: [] },
  ];
  for (const block of blocks) {
    if (block.style === "h2" || block.style === "h1") {
      const heading = toPlainText(block);
      const slug = heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      sections.push({ id: `insight-${sections.length}-${slug}`, heading, blocks: [] });
    } else {
      sections[sections.length - 1].blocks.push(block);
    }
  }
  const headings = sections.filter((section) => section.id);

  return (
    <>
      {headings.length >= 5 && (
        <nav className={styles.contents} aria-label="In this article">
          <p>In this article</p>
          <ol>
            {headings.map(({ id, heading }) => (
              <li key={id}><a href={`#${id}`}>{heading}</a></li>
            ))}
          </ol>
        </nav>
      )}
      {sections.filter(({ heading, blocks }) => heading || blocks.length).map(
        ({ id, heading, blocks }) => (
          <section className={styles.proseSection} key={id || "opening"}>
            {heading && <h2 id={id}>{heading}</h2>}
            <PortableText value={blocks} components={components} />
          </section>
        ),
      )}
    </>
  );
}
