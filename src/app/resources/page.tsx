import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Resources",
  description: "Articles from CarbonM on plastic waste, circular fuels and industrial decarbonisation.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero">
        <div className="cm-wrap">
          <h1 className="cm-page-title">Ideas on plastic, carbon and chemistry.</h1>
          <p className="cm-lede">How we think about waste, process data and the products that come from them.</p>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap cm-cards">
          {blogPosts.map((p) => (
            <Link key={p.slug} href={`/resources/${p.slug}`} className="cm-card">
              <p>{p.category}</p>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <span className="cm-fact">{p.readTime}</span>
            </Link>
          ))}
        </div>
        <div className="cm-wrap" style={{ marginTop: "2.5rem" }}>
          <Link href="/news" className="cm-textlink">
            Recognition and news
          </Link>
        </div>
      </section>
    </div>
  );
}
