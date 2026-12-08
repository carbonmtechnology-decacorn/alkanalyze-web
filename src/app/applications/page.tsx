import HeroMedia from "@/components/HeroMedia";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Where CarbonM oil goes: LDO substitution in boilers and furnaces, refinery co-processing, circular naphtha for petrochemicals, and marine fuel in MGO and VLSFO applications.",
  alternates: { canonical: "/applications" },
};

const uses = [
  {
    name: "FuelMax",
    title: "Boilers, furnaces and LDO substitution",
    body: "Clean, decontaminated oil that drops in where light diesel oil is burned today, and feeds refinery co-processing.",
    fact: "Flash point 62°C",
    href: "/pathways/p2fuel",
  },
  {
    name: "NovaNaph",
    title: "Refinery co-processing and petrochemicals",
    body: "Naphtha-grade oil for refiners and crackers that turn it into the building blocks of new plastics.",
    fact: "38 to 140°C boiling range",
    href: "/pathways/p2naphtha",
  },
  {
    name: "Marine",
    title: "MGO and VLSFO applications",
    body: "Low-sulphur, low-ash oil for marine fuel suppliers and operators looking to cut fossil content.",
    fact: "Sulphur 0.02%",
    href: "/pathways/p2marine",
  },
];

const feeds = [
  "PE-rich streams",
  "PP-rich streams",
  "PS-rich streams",
  "Multilayer and low-value mixed plastic (MLP)",
  "Plastic that would otherwise reach landfills or incinerators",
];

export default function ApplicationsPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-media>
        <HeroMedia image="/img/marine.jpg" video="/img/marine.mp4" />
        <div className="cm-wrap">
          <h1 className="cm-page-title">Waste plastic in. Industry-ready oil out.</h1>
          <p className="cm-lede">
            One clean oil serves several markets. Today it replaces fossil fuel and feedstock; next it
            becomes specialty chemicals and SAF.
          </p>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap">
          <h2 className="cm-h3">Working in industry today</h2>
          <div className="cm-cards">
            {uses.map((u) => (
              <Link key={u.name} href={u.href} className="cm-card">
                <h3>{u.name}</h3>
                <strong style={{ fontFamily: "var(--cm-display)", fontWeight: 600 }}>{u.title}</strong>
                <p>{u.body}</p>
                <span className="cm-fact">{u.fact}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-band cm-band-light">
        <div className="cm-wrap cm-twocol">
          <div>
            <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
              What we convert.
            </h2>
            <p className="cm-lede">
              We take the plastic that mechanical recycling cannot: mixed, multilayer and contaminated waste.
            </p>
          </div>
          <ul className="cm-list">
            {feeds.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap cm-twocol">
          <div>
            <span className="cm-chip">In development</span>
            <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)", marginTop: "1rem" }}>
              Next: specialty chemicals and SAF.
            </h2>
          </div>
          <div>
            <p>
              The same precursors refine into circular D40 to D100 solvents, lubricant base oils and
              jet-range fuel.
            </p>
            <Link href="/specialty-chemicals" className="cm-textlink">
              See what we are building
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
