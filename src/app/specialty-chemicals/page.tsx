import HeroMedia from "@/components/HeroMedia";
import type { Metadata } from "next";
import Link from "next/link";
import ChainField from "@/components/cinema/ChainField";

export const metadata: Metadata = {
  title: "Specialty chemicals and SAF",
  description:
    "CarbonM refines clean FuelMax and NovaNaph precursors toward circular D40 to D100 solvents, premium lubricant base oils and sustainable aviation fuel.",
  alternates: { canonical: "/specialty-chemicals" },
};

const solvents = [
  { grade: "D40", use: "Degreasing and aerosols" },
  { grade: "D60", use: "Paints and inks" },
  { grade: "D80", use: "Metalworking and rust prevention" },
  { grade: "D100", use: "Slow-drying cleaners" },
];

export default function SpecialtyChemicalsPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-tone="mint" data-media style={{ minHeight: "78svh", display: "flex", alignItems: "flex-end" }}>
        <HeroMedia image="/img/specialty.jpg" video="/img/specialty.mp4" />
        <ChainField stage={4} intensity={0.8} className="cm-hero-chains" />
        <div className="cm-wrap" style={{ position: "relative" }}>
          <span className="cm-chip">In development</span>
          <h1 className="cm-page-title">From plastic waste to the molecules industry buys.</h1>
          <p className="cm-lede">
            FuelMax and NovaNaph are clean, well-characterised starting points. Further processing
            takes them into circular solvents, premium lubricant base oils and sustainable aviation fuel.
          </p>
          <div className="cm-hero-actions" style={{ opacity: 1, animation: "none" }}>
            <Link href="/contact?topic=Specialty%20chemicals" className="cm-btn">
              Discuss specialty chemicals
            </Link>
            <Link href="/contact?topic=SAF" className="cm-btn cm-btn-ghost">
              Discuss SAF
            </Link>
          </div>
        </div>
      </section>

      <section className="cm-band" id="solvents">
        <div className="cm-wrap cm-twocol">
          <div>
            <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
              Circular solvents, D40 to D100.
            </h2>
            <p className="cm-lede">
              Boiling between 155 and 280°C, the paraffin-rich cuts of our oil become low-odour solvents for
              coatings, cleaning and metal care.
            </p>
          </div>
          <div className="cm-table-wrap" tabIndex={0} role="region" aria-label="Data table, scrolls sideways on small screens">
            <table className="cm-table">
              <thead>
                <tr>
                  <th>Grade</th>
                  <th>Where it is used</th>
                </tr>
              </thead>
              <tbody>
                {solvents.map((s) => (
                  <tr key={s.grade}>
                    <td>
                      <strong>{s.grade}</strong>
                    </td>
                    <td>{s.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="cm-band cm-band-light" id="lubricants">
        <div className="cm-wrap cm-twocol">
          <div>
            <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
              Premium lubricant base oils.
            </h2>
          </div>
          <div>
            <p>
              About a third of our oil is olefins: reactive molecules we preserve rather than burn. Controlled
              oligomerisation joins them into longer chains, and hydrofinishing turns those chains into
              heavy base oils.
            </p>
            <ul className="cm-list" style={{ marginTop: "1.5rem" }}>
              <li>Engine, gear and hydraulic oils</li>
              <li>Compressor oils and greases</li>
              <li>Built from a recycled-carbon feedstock</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cm-band" id="saf">
        <div className="cm-wrap cm-twocol">
          <div>
            <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
              Sustainable aviation fuel.
            </h2>
            <p className="cm-lede">Jet-range hydrocarbons, C8 to C16, from the plastic that was heading to landfill.</p>
          </div>
          <div>
            <p>
              Aviation has no practical substitute for liquid fuel, and it is one of the few markets where
              recycled carbon commands a premium. Hydrotreatment and selective hydroisomerisation take the
              clean paraffin-rich cuts of our precursors into the jet range.
            </p>
            <Link href="/pathways/p2jet" className="cm-textlink">
              Read about plastic to jet
            </Link>
          </div>
        </div>
      </section>

      <section className="cm-band cm-band-light">
        <div className="cm-wrap">
          <h2 className="cm-h3">It all starts with a clean precursor</h2>
          <div className="cm-cards">
            <Link href="/pathways/p2fuel" className="cm-card">
              <h3>FuelMax</h3>
              <p>LDO-grade precursor oil, working in industry today.</p>
            </Link>
            <Link href="/pathways/p2naphtha" className="cm-card">
              <h3>NovaNaph</h3>
              <p>Naphtha-grade precursor oil for crackers and refiners.</p>
            </Link>
            <Link href="/technology/magnet" className="cm-card">
              <h3>Magnet</h3>
              <p>The purification that makes every downstream route possible.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
