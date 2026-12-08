const products = [
  {
    id: "solvents",
    name: "Circular solvents",
    detail: "D40 / D60 / D80 / D100 development targets",
    body: "Developing solvent cuts around composition, stability and application-specific performance.",
    status: "Product development",
    href: "/specialty-chemicals#solvents",
  },
  {
    id: "base-oils",
    name: "Lubricant base oils",
    detail: "Paraffinic and PAO-type routes",
    body: "Researching hydrocarbon upgrading and oligomerisation routes for higher-value lubricant ingredients.",
    status: "Research & development",
    href: "/specialty-chemicals#base-oils",
  },
  {
    id: "saf",
    name: "Sustainable aviation fuel",
    detail: "P2J / aviation development programme",
    body: "Working toward SAF through further upgrading, production-pathway approval and finished-fuel qualification.",
    status: "In development / qualification pending",
    href: "/pathways/p2jet",
  },
];
export default function ProductRoadmap() {
  return (
    <section id="product-roadmap" className="roadmap-section field-wrap">
      <div className="section-topline">
        <span>The product horizon</span>
        <span>Specialty chemicals & aviation</span>
      </div>
      <div className="section-title-row">
        <h2>
          More value.
          <br />
          <em>From every fraction.</em>
        </h2>
        <p>
          Our demonstrated FuelMax and NovaNaph work provides the foundation.
          Solvents, lubricant base oils and SAF are the next development
          programmes.
        </p>
      </div>
      <div className="roadmap-rows">
        {products.map((p, i) => (
          <a href={p.href} key={p.id}>
            <span className="technical-label">
              0{i + 1} / {p.status}
            </span>
            <h3>
              {p.name}
              <span aria-hidden="true">↗</span>
            </h3>
            <div>
              <strong>{p.detail}</strong>
              <p>{p.body}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
