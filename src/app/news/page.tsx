import type { Metadata } from "next";
import Link from "next/link";
import Recognition from "@/components/Recognition";
import { newsFeatures } from "@/data/recognition";

export const metadata: Metadata = {
  title: "Recognition and news",
  description: "Programme wins, founder recognition and press coverage for CarbonM, with links to the original announcements.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "CarbonM recognition and news",
    url: "https://carbonmfuel.com/news",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: newsFeatures.map((n, i) => ({ "@type": "ListItem", position: i + 1, name: n.title, url: n.href })),
    },
  };
  return (
    <div className="cm-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="cm-page-hero">
        <div className="cm-wrap">
          <h1 className="cm-page-title">Recognition and news.</h1>
          <p className="cm-lede">Read the original announcements and reporting behind our wins.</p>
        </div>
      </section>
      <Recognition full />
      <section className="cm-band">
        <div className="cm-wrap">
          <Link href="/contact" className="cm-textlink" style={{ marginTop: 0 }}>
            Press and partnership enquiries
          </Link>
        </div>
      </section>
    </div>
  );
}
