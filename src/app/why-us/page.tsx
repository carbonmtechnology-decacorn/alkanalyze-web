import HeroMedia from "@/components/HeroMedia";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why CarbonM",
  description:
    "Higher oil yield, cleaner oil and a route to specialty chemicals and SAF: why industry works with CarbonM.",
  alternates: { canonical: "/why-us" },
};

const reasons = [
  {
    title: "More oil from every tonne of waste.",
    body: "YieldBoost tunes pyrolysis to the feedstock in front of it and reaches 70% oil yield, where standard-condition chemical recycling returns 40 to 60%.",
    stat: "70%",
    label: "oil yield",
  },
  {
    title: "Oil that behaves like the fuel it replaces.",
    body: "Magnet removes chlorides, sulphur, acidity and carbon-residue precursors. The oil that remains is clean, decontaminated and ready for drop-in substitution and co-processing.",
    stat: "76%",
    label: "less chloride",
  },
  {
    title: "Fewer stoppages on the burner and furnace.",
    body: "Lower contaminant load means less fouling and fewer fuel-related stops. FuelMax users see 20 to 30% less fuel-related downtime, which keeps boilers and furnaces producing.",
    stat: "20 to 30%",
    label: "less fuel-related downtime",
  },
  {
    title: "A clean start for higher-value products.",
    body: "Purified FuelMax and NovaNaph are the precursors for circular solvents, lubricant base oils and jet-range fuel. The cleaner the starting point, the further the chemistry can go.",
    stat: "C8 to C16",
    label: "jet range targeted",
  },
  {
    title: "A process that gets better with use.",
    body: "Operating data tunes YieldBoost. Product data tunes the Magnet recipe. Every batch of waste improves the next.",
    stat: "1M+",
    label: "process datapoints",
  },
  {
    title: "Waste nobody else wants.",
    body: "PE, PP and PS-rich streams, multilayer and low-value mixed plastic: material that would otherwise reach landfills or incinerators.",
    stat: "MLP",
    label: "accepted as feedstock",
  },
];

export default function WhyUsPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-media>
        <HeroMedia image="/img/feedstock.jpg" />
        <div className="cm-wrap">
          <h1 className="cm-page-title">Why industry works with CarbonM.</h1>
          <p className="cm-lede">
            Higher yield, cleaner oil and a clear route from waste plastic to the chemicals and fuels
            that sit further up the value chain.
          </p>
        </div>
      </section>

      <section className="cm-band cm-band-light">
        <div className="cm-wrap">
          {reasons.map((r) => (
            <article
              key={r.title}
              className="cm-twocol"
              style={{ padding: "2.25rem 0", borderTop: "1px solid rgba(12,36,27,.2)" }}
            >
              <div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "var(--cm-display)",
                    fontStretch: "78%",
                    fontWeight: 640,
                    fontSize: "clamp(2.6rem,5vw,4.4rem)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    color: "var(--cm-pine)",
                  }}
                >
                  {r.stat}
                </p>
                <p style={{ margin: "0.4rem 0 0" }}>{r.label}</p>
              </div>
              <div>
                <h2 className="cm-h3" style={{ marginBottom: "0.75rem" }}>
                  {r.title}
                </h2>
                <p style={{ margin: 0, maxWidth: "38rem" }}>{r.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
            See the data, then talk to us.
          </h2>
          <div className="cm-hero-actions" style={{ opacity: 1, animation: "none" }}>
            <Link href="/outputs" className="cm-btn cm-btn-ghost">
              Lab data
            </Link>
            <Link href="/contact" className="cm-btn">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
