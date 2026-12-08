import type { Metadata } from "next";
import Link from "next/link";
import {
  fuelMaxComparisonRows,
  magnetEfficiencyRows,
  novaNaphDistillation,
  novaNaphHighlights,
  labSource,
} from "@/data/specs";

export const metadata: Metadata = {
  title: "Lab data",
  description:
    "Third-party laboratory results for CarbonM Magnet-purified oil, FuelMax and NovaNaph, from Macana Analytical Laboratory, an NABL accredited laboratory.",
  alternates: { canonical: "/outputs" },
};

export default function OutputsPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-tone="mint">
        <div className="cm-wrap">
          <h1 className="cm-page-title">The numbers behind the oil.</h1>
          <p className="cm-lede">
            Measured results for Magnet purification, FuelMax and NovaNaph, tested by {labSource.legalName}, an{" "}
            {labSource.accreditation}.
          </p>
        </div>
      </section>

      <section className="cm-band" id="magnet-efficiency">
        <div className="cm-wrap">
          <h2 className="cm-h3">Magnet: same oil, before and after</h2>
          <div className="cm-table-wrap" tabIndex={0} role="region" aria-label="Data table, scrolls sideways on small screens">
            <table className="cm-table">
              <thead>
                <tr>
                  <th>Measure</th>
                  <th>Raw oil</th>
                  <th>After Magnet</th>
                  <th>Change</th>
                </tr>
              </thead>
              <tbody>
                {magnetEfficiencyRows.map((r) => (
                  <tr key={r.parameter}>
                    <td>{r.parameter}</td>
                    <td>{r.raw}</td>
                    <td>{r.upgraded}</td>
                    <td>{r.improvement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="cm-band cm-band-light" id="fuelmax">
        <div className="cm-wrap">
          <h2 className="cm-h3">FuelMax against the fuels it replaces</h2>
          <div className="cm-table-wrap" tabIndex={0} role="region" aria-label="Data table, scrolls sideways on small screens">
            <table className="cm-table">
              <thead>
                <tr>
                  <th>Measure</th>
                  <th>FuelMax</th>
                  <th>LDO</th>
                  <th>HFO</th>
                  <th>Other pyrolysis oil</th>
                </tr>
              </thead>
              <tbody>
                {fuelMaxComparisonRows.map((r) => (
                  <tr key={r.parameter}>
                    <td>{r.parameter}</td>
                    <td>
                      <strong>{r.fuelmax}</strong>
                    </td>
                    <td>{r.ldo}</td>
                    <td>{r.hfo}</td>
                    <td>{r.otherPyOil}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/pathways/p2fuel" className="cm-textlink">
            About FuelMax
          </Link>
        </div>
      </section>

      <section className="cm-band" id="novanaph">
        <div className="cm-wrap">
          <h2 className="cm-h3">NovaNaph distillation profile</h2>
          <div className="cm-cards" style={{ marginBottom: "2rem" }}>
            {novaNaphHighlights.map((h) => (
              <div key={h.label} className="cm-card">
                <p>{h.label}</p>
                <h3>{h.value}</h3>
              </div>
            ))}
          </div>
          <div className="cm-table-wrap" tabIndex={0} role="region" aria-label="Data table, scrolls sideways on small screens">
            <table className="cm-table">
              <thead>
                <tr>
                  {novaNaphDistillation.map((d) => (
                    <th key={d.label}>{d.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {novaNaphDistillation.map((d) => (
                    <td key={d.label}>{d.temperature}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <Link href="/pathways/p2naphtha" className="cm-textlink">
            About NovaNaph
          </Link>
        </div>
      </section>
    </div>
  );
}
