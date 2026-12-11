import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Specialty Chemicals — Solvents & Lubricant Base Oils",
  description:
    "CarbonM’s development programmes for D40–D100 circular solvents, lubricant base oils and PAO-type products, alongside SAF development.",
  alternates: { canonical: "/specialty-chemicals" },
};
export default function SpecialtyChemicalsPage() {
  return (
    <div className="route-page">
      <section className="route-hero">
        <div className="field-wrap">
          <span className="technical-label">
            Specialty chemicals / Development portfolio
          </span>
          <h1>
            Beyond fuel.
            <br />
            <em>Into chemical value.</em>
          </h1>
          <p>
            Building from demonstrated FuelMax and NovaNaph work toward circular
            solvents, lubricant ingredients and aviation applications.
          </p>
          <a
            className="field-button mt-8"
            href="mailto:shashwatsharma@carbonmfuel.com?subject=Specialty%20chemicals%20development"
          >
            Discuss a product programme ↗
          </a>
        </div>
      </section>
      <nav
        className="route-section-nav field-wrap"
        aria-label="Specialty chemical programmes"
      >
        <a href="#solvents">Solvents ↓</a>
        <a href="#base-oils">Base oils ↓</a>
        <a href="#aviation">SAF ↓</a>
      </nav>
      <section id="solvents" className="field-wrap specialty-section">
        <span className="technical-label">01 / Product development</span>
        <h2>Circular solvent cuts.</h2>
        <p>
          D40, D60, D80 and D100 are development targets for distinct solvent
          applications. Product work focuses on controlled hydrocarbon
          composition, distillation behaviour, odour, stability and
          compatibility. These grade names do not establish that a finished
          product has met a buyer’s specification.
        </p>
        <ul className="specialty-cut-list">
          {["D40", "D60", "D80", "D100"].map((s) => (
            <li key={s}>
              <strong>{s}</strong>
              <span>Development target</span>
            </li>
          ))}
        </ul>
        <Link className="field-link" href="/outputs">
          Existing FuelMax & NovaNaph evidence ↗
        </Link>
      </section>
      <section id="base-oils" className="field-wrap specialty-section">
        <span className="technical-label">02 / Research & development</span>
        <h2>Lubricant base oils.</h2>
        <p>
          CarbonM is investigating paraffinic and PAO-type base-oil routes,
          including controlled oligomerisation and further hydrocarbon
          upgrading. Viscosity, low-temperature behaviour, oxidation stability
          and impurity control are product-development questions. No base-oil
          group classification or finished-lubricant approval is claimed.
        </p>
        <a
          className="field-link"
          href="mailto:shashwatsharma@carbonmfuel.com?subject=Lubricant%20base%20oil%20R%26D"
        >
          Discuss base-oil research ↗
        </a>
      </section>
      <section id="aviation" className="field-wrap specialty-section">
        <span className="technical-label">03 / Aviation development</span>
        <h2>Working toward SAF.</h2>
        <p>
          Our aviation programme targets sustainable aviation fuel. Further
          process development, approval of the intended production route,
          sustainability eligibility and finished-fuel qualification remain
          milestones to achieve. A jet-range cut alone is not certified SAF.
        </p>
        <Link className="field-link" href="/pathways/p2jet">
          Explore P2J ↗
        </Link>
      </section>
    </div>
  );
}
