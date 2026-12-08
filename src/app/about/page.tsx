import HeroMedia from "@/components/HeroMedia";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { advisors, team } from "@/data/team";

export const metadata: Metadata = {
  title: "Company and team",
  description:
    "CarbonM was founded in 2025 by BITS Pilani engineers to turn plastic waste into specialty chemicals and sustainable aviation fuel.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const [mihir, shashwat, ...members] = team;

  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-media>
        <HeroMedia image="/img/lab.jpg" />
        <div className="cm-wrap">
          <h1 className="cm-page-title">Founded in 2025 to give plastic waste a second life as chemistry.</h1>
          <p className="cm-lede">
            CarbonM FuelMax Technology builds the process that turns mixed plastic waste into clean oil,
            then into the specialty chemicals and aviation fuel that industry needs.
          </p>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap cm-twocol">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
            What we build.
          </h2>
          <div>
            <p>
              YieldBoost converts mixed plastic waste to oil at 70% yield. Magnet purifies that oil into FuelMax
              and NovaNaph, clean precursor materials in LDO and naphtha grades. They already replace fossil
              fuel and feedstock, and they are the starting point for specialty chemicals and SAF.
            </p>
            <p>
              Our technologies learn from every run, so each batch of waste makes the next batch of
              product better.
            </p>
            <Link href="/technology" className="cm-textlink">
              See the technology
            </Link>
          </div>
        </div>
      </section>

      <section className="cm-band" id="team">
        <div className="cm-wrap">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)", marginBottom: "2.5rem" }}>
            The people.
          </h2>
          <div className="cm-founder-pair">
            {[mihir, shashwat].map((m) => (
              <article key={m.name} className="cm-founder">
                <Image src={m.image} alt={m.name} width={640} height={800} sizes="(min-width:1000px) 40vw, 100vw" />
                <div>
                  <h3>{m.name}</h3>
                  <p className="cm-role">{m.role}</p>
                  <p>{m.bio}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="cm-members" style={{ marginTop: "clamp(3rem,6vw,5rem)" }}>
            {members.map((m) => (
              <article key={m.name} className="cm-member">
                <Image src={m.image} alt={m.name} width={480} height={600} sizes="(min-width:1000px) 22vw, 50vw" />
                <h3>{m.name}</h3>
                <p className="cm-role">{m.role}</p>
                <p>{m.shortBio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-band cm-band-light" id="advisors">
        <div className="cm-wrap">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)", marginBottom: "2.5rem" }}>
            Advisors.
          </h2>
          <div className="cm-advisors">
            {advisors.map((a) => (
              <article key={a.name} className="cm-advisor">
                <h3>{a.name}</h3>
                <p className="cm-role">{a.role.replace(/^Advisor( — )?/, "") || "Advisor"}</p>
                <p>{a.advisoryFocus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap">
          <h2 className="cm-h2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
            Work with us.
          </h2>
          <p className="cm-lede" style={{ marginBottom: "1.75rem" }}>
            Waste suppliers, fuel and chemical buyers, research partners and investors.
          </p>
          <Link href="/contact" className="cm-btn">
            Start a conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
