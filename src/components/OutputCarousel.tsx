import Image from "next/image";
import {
  ArrowDownRight,
  Beaker,
  BrainCircuit,
  Fuel,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const slides = [
  {
    title: "YieldBoost optimisation",
    kicker: "Physics-informed process value",
    metric: "C5–C20",
    unit: "hydrocarbon vapour selectivity target",
    description:
      "YieldBoost combines kinetic modelling, process measurements and soft-sensor estimates to recommend operating conditions that favour valuable hydrocarbon vapour fractions. This is an optimisation objective, not a measured uplift claim.",
    icon: BrainCircuit,
    image: "/intelligence-ml.jpg",
    bullets: [
      "Kinetics + measured reactor variables",
      "Heating-zone and auger recommendations",
      "Direct composition validation pathway",
    ],
  },
  {
    title: "Magnet efficiency",
    kicker: "Before / after upgrading",
    metric: "76.2%",
    unit: "chloride reduction",
    description:
      "Raw pyrolysis oil is upgraded toward a cleaner, lower-contaminant fuel/feedstock stream while maintaining high liquid recovery.",
    icon: Beaker,
    image: "/magnet-comparison.webp",
    bullets: [
      "147 mg/kg -> 35 mg/kg chloride",
      "0.028 wt% -> 0.016 wt% sulphur",
      "98 vol% -> 95 vol% oil recovery",
    ],
  },
  {
    title: "FuelMax",
    kicker: "Circular industrial fuel pathway",
    metric: "10,870",
    unit: "kcal/kg GCV",
    description:
      "Upgraded plastic oil intended for industrial thermal applications and selected marine fuel pathways, subject to site-specific testing and approval.",
    icon: Fuel,
    image: "/heavy-industry.jpg",
    bullets: ["Flash point 62°C", "Sulphur 0.02%", "Carbon residue 0.18%"],
  },
  {
    title: "NovaNaph",
    kicker: "Circular naphtha pathway",
    metric: "140°C",
    unit: "final boiling point",
    description:
      "A naphtha-range stream with ASTM D86 distillation data for future petrochemical qualification and refinery coprocessing discussions.",
    icon: Sparkles,
    image: "/circular-economy.jpg",
    bullets: ["IBP 38°C", "50% recovery 94°C", "95% recovery 135°C"],
  },
  {
    title: "Validation boundary",
    kicker: "Careful claims only",
    metric: "3rd",
    unit: "party lab source",
    description:
      "Certification, application approval, marine-fuel acceptance and cracker qualification remain separate partner-specific steps.",
    icon: ShieldCheck,
    image: "/ship-marine.jpg",
    bullets: [
      "Macana Labs source language",
      "No certification overclaiming",
      "Application-specific validation",
    ],
  },
];

export default function OutputCarousel() {
  return (
    <section
      id="evidence-selector"
      className="evidence-selector"
      aria-label="Product and technology evidence"
    >
      <div className="evidence-intro">
        <span className="technical-label">Evidence selector</span>
        <h2>Explore the product evidence.</h2>
        <p>
          Open a topic to read the result, its source context and the
          qualification boundary.
        </p>
      </div>
      {slides.map((slide, index) => {
        const Icon = slide.icon;
        return (
          <details
            key={slide.title}
            name="carbonm-output-evidence"
            id={`evidence-${index}`}
            className="evidence-item"
            open={index === 0}
          >
            <summary>
              <span className="evidence-number">0{index + 1}</span>
              <Icon aria-hidden="true" size={20} />
              <span>{slide.title}</span>
              <ArrowDownRight className="evidence-arrow" aria-hidden="true" />
            </summary>
            <div className="evidence-body">
              <figure className="evidence-photo">
                <Image
                  src={slide.image}
                  alt={
                    index === 1
                      ? "Original CarbonM sample photograph: dark untreated pyrolysis oil on the left, amber-yellow Magnet-upgraded oil on the right"
                      : slide.title
                  }
                  fill
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className="object-cover"
                />
                {index === 1 && (
                  <figcaption>
                    Original CarbonM photograph. Separate from the reported
                    laboratory test batch.
                  </figcaption>
                )}
              </figure>
              <div className="evidence-copy">
                <span className="technical-label">{slide.kicker}</span>
                <h3>{slide.title}</h3>
                <div className="evidence-metric">
                  <strong>{slide.metric}</strong>
                  <span>{slide.unit}</span>
                </div>
                <p>{slide.description}</p>
                <ul>
                  {slide.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a
                  href={
                    index === 0
                      ? "/technology/yieldboost"
                      : index === 1
                        ? "/technology/magnet"
                        : "/contact"
                  }
                  className="field-link"
                >
                  {index < 2
                    ? "Explore the technology"
                    : "Discuss qualification"}{" "}
                  ↗
                </a>
              </div>
            </div>
          </details>
        );
      })}
    </section>
  );
}
