import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/cinema/Hero";
import ProcessFilm from "@/components/cinema/ProcessFilm";
import Destinations from "@/components/cinema/Destinations";
import Engine from "@/components/cinema/Engine";
import MagnetProof from "@/components/cinema/MagnetProof";
import Recognition from "@/components/Recognition";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: { absolute: "CarbonM | Plastic waste, rebuilt as specialty chemicals and SAF" },
  description:
    "CarbonM turns mixed plastic waste into clean FuelMax and NovaNaph precursor oils with YieldBoost and Magnet, and refines them toward specialty chemicals and sustainable aviation fuel.",
  alternates: { canonical: "/" },
};

const entities = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://carbonmfuel.com/#website",
      url: "https://carbonmfuel.com",
      name: "CarbonM",
      publisher: { "@id": "https://carbonmfuel.com/#organization" },
    },
    ...[
      {
        name: "YieldBoost",
        description: "Adaptive pyrolysis control that raises oil yield from mixed plastic waste.",
        url: "/technology/yieldboost",
      },
      {
        name: "Magnet",
        description: "Patent-filed purification platform that turns pyrolysis oil into clean precursor oil.",
        url: "/technology/magnet",
      },
      {
        name: "FuelMax",
        description: "LDO-grade precursor oil for drop-in substitution, co-processing and marine fuel use.",
        url: "/pathways/p2fuel",
      },
      {
        name: "NovaNaph",
        description: "Naphtha-grade precursor oil for refinery co-processing and petrochemical use.",
        url: "/pathways/p2naphtha",
      },
    ].map((p) => ({
      "@type": "DefinedTerm",
      name: p.name,
      description: p.description,
      url: "https://carbonmfuel.com" + p.url,
      inDefinedTermSet: "https://carbonmfuel.com/technology",
    })),
  ],
};

export default function Home() {
  const founders = team.slice(0, 2);
  return (
    <div className="cm">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entities) }} />
      <Hero />
      <ProcessFilm />
      <Destinations />
      <Engine />
      <MagnetProof />
      <Recognition />

      <section className="cm-section cm-people" id="people">
        <div className="cm-wrap cm-people-grid">
          <div>
            <h2 className="cm-h2">The people turning waste into chemistry.</h2>
            <p className="cm-lede">
              Founded by BITS Pilani engineers, CarbonM brings together process developers,
              materials scientists and supply-chain leaders.
            </p>
            <Link href="/about#team" className="cm-textlink">
              Meet the team
            </Link>
          </div>
          <div className="cm-founders">
            {founders.map((p) => (
              <figure key={p.name}>
                <Image src={p.image} alt={p.name} width={420} height={520} sizes="(min-width:900px) 22vw, 45vw" />
                <figcaption>
                  <strong>{p.name}</strong>
                  <span>{p.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-section cm-finale" id="contact-cta">
        <div className="cm-wrap">
          <h2 className="cm-finale-title">Bring us a waste stream or a specification.</h2>
          <p className="cm-lede">
            Waste suppliers, fuel and chemical buyers, refiners and investors: tell us what
            you need and we will tell you how we can supply it.
          </p>
          <div className="cm-hero-actions">
            <Link href="/contact" className="cm-btn">
              Start a conversation
            </Link>
            <a href="mailto:shashwatsharma@carbonmfuel.com" className="cm-btn cm-btn-ghost">
              shashwatsharma@carbonmfuel.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
