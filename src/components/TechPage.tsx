import Link from "next/link";
import type { ReactNode } from "react";
import HeroMedia from "@/components/HeroMedia";

type Props = {
  tone?: "mint" | "sky";
  image?: string;
  chip?: string;
  title: string;
  lede: string;
  stats?: { value: string; label: string }[];
  featuresTitle: string;
  features: string[];
  extra?: ReactNode;
  cta?: { label: string; topic: string };
  links?: { label: string; href: string }[];
};

export default function TechPage({
  tone,
  image,
  chip,
  title,
  lede,
  stats,
  featuresTitle,
  features,
  extra,
  cta = { label: "Talk to us", topic: "Something else" },
  links = [],
}: Props) {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-tone={tone} data-media={image ? "" : undefined}>
        {image && <HeroMedia image={image} />}
        <div className="cm-wrap">
          {chip && <span className="cm-chip">{chip}</span>}
          <h1 className="cm-page-title">{title}</h1>
          <p className="cm-lede">{lede}</p>
          <div className="cm-hero-actions" style={{ opacity: 1, animation: "none" }}>
            <Link href={`/contact?topic=${encodeURIComponent(cta.topic)}`} className="cm-btn">
              {cta.label}
            </Link>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="cm-btn cm-btn-ghost">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {stats && (
        <section className="cm-band cm-band-light">
          <div className="cm-wrap">
            <dl className="cm-proof" style={{ margin: 0, borderTop: 0 }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="cm-band">
        <div className="cm-wrap cm-twocol">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
            {featuresTitle}
          </h2>
          <ul className="cm-list">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      {extra}
    </div>
  );
}
