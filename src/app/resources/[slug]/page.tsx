import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/resources/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article", images: [{ url: post.image }] },
  };
}

function renderContent(content: string) {
  return content
    .split("\n\n")
    .map((section) => section.trim())
    .filter(Boolean)
    .map((section, index) =>
      section.startsWith("## ") ? (
        <h2 key={index} className="cm-h3" style={{ marginTop: "2.5rem" }}>
          {section.replace("## ", "")}
        </h2>
      ) : section.startsWith("### ") ? (
        <h3 key={index} className="cm-h3" style={{ marginTop: "2rem", fontSize: "1.3rem" }}>
          {section.replace("### ", "")}
        </h3>
      ) : (
        <p key={index} style={{ margin: "1.1rem 0" }}>
          {section}
        </p>
      ),
    );
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="cm-page">
      <section className="cm-page-hero">
        <div className="cm-wrap">
          <p className="cm-lede" style={{ marginBottom: "1rem" }}>
            {post.category}, {post.date}, {post.readTime}
          </p>
          <h1 className="cm-page-title">{post.title}</h1>
          <p className="cm-lede">{post.excerpt}</p>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap" style={{ maxWidth: "46rem" }}>
          {renderContent(post.content)}
          <Link href="/resources" className="cm-textlink">
            All articles
          </Link>
        </div>
      </section>

      <section className="cm-band cm-band-light">
        <div className="cm-wrap">
          <h2 className="cm-h3">Keep reading</h2>
          <div className="cm-cards">
            {related.map((r) => (
              <Link key={r.slug} href={`/resources/${r.slug}`} className="cm-card">
                <h3>{r.title}</h3>
                <p>{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
