import Link from "next/link";
import { today } from "@/data/story";

const next = [
  {
    id: "specialty",
    range: "D40 to D100",
    rangeNote: "solvent grades",
    title: "Specialty chemicals",
    body: "Solvents, oligomers and lubricant-range base oils: the ingredients inside paints, coatings and industrial formulations, made from carbon that used to be waste.",
    points: ["Circular solvents", "Premium base oils", "Oligomers"],
    href: "/specialty-chemicals",
    cta: "Explore specialty chemicals",
  },
  {
    id: "saf",
    range: "C8 to C16",
    rangeNote: "jet range",
    title: "Sustainable aviation fuel",
    body: "The same clean precursors, upgraded further toward jet-range hydrocarbons. A second life for plastic, in the air.",
    points: ["Jet-range hydrocarbons", "Recycled-carbon fuel route", "Built on clean precursors"],
    href: "/pathways/p2jet",
    cta: "Explore SAF",
  },
];

export default function Destinations() {
  return (
    <section className="cm-section cm-dest" id="destinations">
      <div className="cm-wrap">
        <header className="cm-head">
          <h2 className="cm-h2">Where the molecules go next.</h2>
          <p className="cm-lede">
            Precursor oils are the starting point. With additional processing they become
            higher-value products that industry buys by the tonne.
          </p>
        </header>

        <div className="cm-next">
          {next.map((n) => (
            <article key={n.id} className="cm-next-card" data-kind={n.id}>
              <span className="cm-chip">In development</span>
              <p className="cm-range">
                <strong>{n.range}</strong>
                <span>{n.rangeNote}</span>
              </p>
              <h3>{n.title}</h3>
              <p>{n.body}</p>
              <ul>
                {n.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Link href={n.href} className="cm-textlink">
                {n.cta}
              </Link>
            </article>
          ))}
        </div>

        <div className="cm-today">
          <h3 className="cm-h3">Working in industry today</h3>
          <div className="cm-today-rows">
            {today.map((t) => (
              <Link key={t.name} href={t.href} className="cm-today-row">
                <span className="cm-today-name">{t.name}</span>
                <span className="cm-today-copy">
                  <strong>{t.title}</strong>
                  <span>{t.body}</span>
                </span>
                <span className="cm-today-fact">{t.fact}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
