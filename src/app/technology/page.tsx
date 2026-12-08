import HeroMedia from "@/components/HeroMedia";
import Link from "next/link";
import { stages } from "@/data/story";
import { proofPoints } from "@/data/story";

export default function TechnologyPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-media>
        <HeroMedia image="/img/technology.jpg" video="/img/technology.mp4" />
        <div className="cm-wrap">
          <h1 className="cm-page-title">YieldBoost converts. Magnet purifies.</h1>
          <p className="cm-lede">
            Two technologies take mixed plastic waste to clean precursor oils, and from there to
            specialty chemicals and sustainable aviation fuel.
          </p>
          <div className="cm-hero-actions" style={{ opacity: 1, animation: "none" }}>
            <Link href="/technology/yieldboost" className="cm-btn">
              YieldBoost
            </Link>
            <Link href="/technology/magnet" className="cm-btn cm-btn-ghost">
              Magnet
            </Link>
          </div>
        </div>
      </section>

      <section className="cm-band cm-band-light">
        <div className="cm-wrap">
          <dl className="cm-proof" style={{ margin: 0, borderTop: 0 }}>
            {proofPoints.map((p) => (
              <div key={p.label}>
                <dt>{p.value}</dt>
                <dd>{p.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap cm-twocol">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
            From waste to molecules, in six steps.
          </h2>
          <ol className="cm-steps">
            {stages.map((s) => (
              <li key={s.id}>
                <Link href={s.href} style={{ color: "inherit", textDecoration: "none" }}>
                  {s.title}
                </Link>
                <span style={{ display: "block", fontFamily: "var(--cm-body)", fontWeight: 400, fontSize: "1.05rem", color: "var(--cm-muted)" }}>
                  {s.chain}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap cm-cards">
          <Link href="/technology/yieldboost" className="cm-card">
            <h3>YieldBoost</h3>
            <p>Adaptive pyrolysis control that raises oil yield from mixed plastic waste.</p>
          </Link>
          <Link href="/technology/magnet" className="cm-card">
            <h3>Magnet</h3>
            <p>Patent-filed purification that turns pyrolysis oil into clean precursor material.</p>
          </Link>
          <Link href="/outputs" className="cm-card">
            <h3>Lab data</h3>
            <p>Third-party results for Magnet, FuelMax and NovaNaph.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
