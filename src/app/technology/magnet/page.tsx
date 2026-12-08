import Image from "next/image";
import TechPage from "@/components/TechPage";
import { magnetEfficiencyRows } from "@/data/specs";

const rows = magnetEfficiencyRows.filter((r) => r.parameter !== "Colour");

export default function MagnetPage() {
  return (
    <TechPage
      image="/film/stage-3.jpg"
      tone="mint"
      chip="Patent filed"
      title="Magnet: from pyrolysis oil to clean precursor material."
      lede="Magnet selects and doses treatment agents to standardise oil from variable plastic waste. The result is clean, decontaminated oil: precursor materials in LDO and naphtha grades."
      stats={[
        { value: "76%", label: "less chloride" },
        { value: "67%", label: "less micro carbon residue" },
        { value: "53%", label: "lower acidity" },
        { value: "95 vol%", label: "oil recovery at 400°C" },
      ]}
      featuresTitle="What Magnet does"
      features={[
        "Removes chlorides, sulphur, acidity and carbon-residue precursors",
        "Keeps the hydrocarbons: oil recovery stays at 95 vol%",
        "Adapts its recipe to each oil, using product data from every run",
        "Produces FuelMax, the LDO-grade precursor, and NovaNaph, the naphtha-grade precursor",
        "Verified by NABL accredited third-party testing",
      ]}
      cta={{ label: "Talk about Magnet", topic: "Something else" }}
      links={[{ label: "See YieldBoost", href: "/technology/yieldboost" }]}
      extra={
        <section className="cm-band cm-band-light">
          <div className="cm-wrap">
            <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
              Same oil, before and after.
            </h2>
            <div className="cm-cards" style={{ gridTemplateColumns: "1.1fr 1fr", alignItems: "start" }}>
              <Image
                src="/magnet-comparison.webp"
                alt="Two laboratory bottles of the same oil: dark untreated pyrolysis oil on the left and clear amber oil after Magnet on the right"
                width={1280}
                height={882}
                sizes="(min-width:1000px) 50vw, 100vw"
                style={{ width: "100%", height: "auto", borderRadius: 20 }}
              />
              <div className="cm-table-wrap" tabIndex={0} role="region" aria-label="Data table, scrolls sideways on small screens">
                <table className="cm-table">
                  <thead>
                    <tr>
                      <th>Measure</th>
                      <th>Raw oil</th>
                      <th>After Magnet</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.parameter}>
                        <td>{r.parameter}</td>
                        <td>{r.raw}</td>
                        <td>{r.upgraded}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p style={{ marginTop: "1.25rem" }}>
              Results from Macana Analytical Laboratory, an NABL accredited laboratory.
            </p>
          </div>
        </section>
      }
    />
  );
}
