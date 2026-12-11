import type { Metadata } from "next";
import Recognition from "@/components/Recognition";
import { newsFeatures } from "@/data/recognition";
export const metadata: Metadata = {
  title: "Wins, Recognition & News",
  description:
    "CarbonM’s programme wins, founder recognition and verified press coverage, with links to the original announcements.",
  alternates: { canonical: "/news" },
};
export default function NewsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "CarbonM wins and news",
    url: "https://carbonmfuel.com/news",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: newsFeatures.map((n, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: n.title,
        url: n.href,
      })),
    },
  };
  return (
    <div className="route-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="route-hero">
        <div className="field-wrap">
          <span className="technical-label">CarbonM / Newsroom</span>
          <h1>
            Recognition.
            <br />
            <em>Progress, in public.</em>
          </h1>
          <p>
            Read the original announcements and reporting behind our wins and
            milestones.
          </p>
          <a className="field-link" href="#recognition">
            Explore wins & coverage ↓
          </a>
        </div>
      </section>
      <Recognition full />
      <div className="field-wrap py-12">
        <a className="field-link" href="/contact">
          Press and partnership enquiries ↗
        </a>
      </div>
    </div>
  );
}
