import HeroMedia from "@/components/HeroMedia";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "CarbonM keeps low-value plastic out of landfills and incinerators and turns its carbon into fuels and chemicals.",
  alternates: { canonical: "/impact" },
};

const areas = [
  {
    title: "Less plastic in landfills and incinerators",
    body: "We take the mixed, multilayer and contaminated plastic that mechanical recycling cannot, the material that would otherwise be buried or burned.",
  },
  {
    title: "Recycled carbon in the supply chain",
    body: "The carbon in waste plastic becomes fuel, solvents, lubricants and jet-range hydrocarbons, displacing fossil carbon at the source.",
  },
  {
    title: "Cleaner industrial fuel",
    body: "FuelMax and the marine-grade oil have low sulphur, ash and water, so they burn cleaner than the fuels they replace.",
  },
  {
    title: "Plastic back to plastic",
    body: "NovaNaph is naphtha that refiners and crackers can turn into the building blocks of new plastics.",
  },
  {
    title: "Value for the waste sector",
    body: "Plastic that had no buyer gets one. That pays collectors and aggregators for the material that is hardest to place.",
  },
];

export default function ImpactPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-tone="mint" data-media>
        <HeroMedia image="/img/feedstock.jpg" />
        <div className="cm-wrap">
          <h1 className="cm-page-title">Carbon worth keeping in circulation.</h1>
          <p className="cm-lede">
            Plastic waste holds valuable carbon. We turn it into the fuels and chemicals that industry needs,
            instead of leaving it in landfills or sending it to be burned.
          </p>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap">
          {areas.map((a) => (
            <article key={a.title} className="cm-twocol" style={{ padding: "2rem 0", borderTop: "1px solid var(--cm-line)" }}>
              <h2 className="cm-h3" style={{ margin: 0 }}>
                {a.title}
              </h2>
              <p style={{ margin: 0, maxWidth: "40rem" }}>{a.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cm-band cm-band-light">
        <div className="cm-wrap">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
            Have a waste stream?
          </h2>
          <p className="cm-lede" style={{ marginBottom: "1.75rem" }}>
            Tell us what you collect and we will tell you what it can become.
          </p>
          <Link href="/contact?topic=Waste%20supply" className="cm-btn">
            Talk about waste supply
          </Link>
        </div>
      </section>
    </div>
  );
}
