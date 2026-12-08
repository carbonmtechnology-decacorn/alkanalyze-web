import HeroMedia from "@/components/HeroMedia";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pathways } from "@/data/pathways";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pathways.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = pathways.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.code}`,
    description: p.description,
    alternates: { canonical: `/pathways/${p.slug}` },
    openGraph: { title: `${p.name} | CarbonM`, description: p.description, url: `/pathways/${p.slug}` },
  };
}

export default async function PathwayPage({ params }: Props) {
  const { slug } = await params;
  const p = pathways.find((x) => x.slug === slug);
  if (!p) notFound();

  const others = pathways.filter((x) => x.slug !== p.slug);
  const tone = p.tone === "amber" ? undefined : p.tone;

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${p.name}: ${p.code}`,
    description: p.description,
    url: `https://carbonmfuel.com/pathways/${p.slug}`,
    isPartOf: { "@id": "https://carbonmfuel.com/#website" },
  };

  return (
    <div className="cm-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="cm-page-hero" data-tone={tone} data-media>
        <HeroMedia image={p.image} />
        <div className="cm-wrap">
          <span className="cm-chip">{p.status}</span>
          <h1 className="cm-page-title">{p.headline}</h1>
          <p className="cm-lede">{p.description}</p>
          <div className="cm-hero-actions" style={{ opacity: 1, animation: "none" }}>
            <Link href={`/contact?topic=${encodeURIComponent(p.topic)}`} className="cm-btn">
              {p.cta}
            </Link>
            <Link href="/technology" className="cm-btn cm-btn-ghost">
              How it is made
            </Link>
          </div>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap cm-twocol">
          <div>
            <h2 className="cm-h3">{p.code}</h2>
            <ol className="cm-steps">
              {p.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div>
            {p.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <h3 className="cm-h3" style={{ marginTop: "2rem" }}>
              Used for
            </h3>
            <ul className="cm-list">
              {p.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cm-band cm-band-light">
        <div className="cm-wrap">
          <h2 className="cm-h3">{p.status === "In development" ? "Where we are heading" : "Measured properties"}</h2>
          <div className="cm-cards">
            {p.facts.map((f) => (
              <div key={f.label} className="cm-card">
                <p>{f.label}</p>
                <h3>{f.value}</h3>
              </div>
            ))}
          </div>
          {p.status === "Available today" && (
            <p style={{ marginTop: "1.5rem" }}>
              Third-party results from Macana Analytical Laboratory, an NABL accredited laboratory.{" "}
              <Link href="/outputs" className="cm-textlink" style={{ marginTop: 0 }}>
                See the full lab data
              </Link>
            </p>
          )}
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap">
          <h2 className="cm-h3">More from the same oil</h2>
          <div className="cm-cards">
            {others.map((o) => (
              <Link key={o.slug} href={`/pathways/${o.slug}`} className="cm-card">
                <span className="cm-chip">{o.status}</span>
                <h3>{o.name}</h3>
                <p>{o.description}</p>
              </Link>
            ))}
            <Link href="/specialty-chemicals" className="cm-card">
              <span className="cm-chip">In development</span>
              <h3>Specialty chemicals</h3>
              <p>Solvents, oligomers and lubricant-range base oils.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
