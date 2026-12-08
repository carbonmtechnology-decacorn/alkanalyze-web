import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to CarbonM about FuelMax, NovaNaph, marine fuel, specialty chemicals, SAF, waste supply or investment.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="cm-page">
      <section className="cm-page-hero" data-tone="mint">
        <div className="cm-wrap">
          <h1 className="cm-page-title">Bring us a waste stream or a specification.</h1>
          <p className="cm-lede">
            Waste suppliers, fuel and chemical buyers, refiners, research partners and investors.
            Tell us what you need.
          </p>
        </div>
      </section>

      <section className="cm-band">
        <div className="cm-wrap cm-contact-grid">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>

          <div className="cm-reach">
            <div>
              <h3>Email</h3>
              <a href="mailto:shashwatsharma@carbonmfuel.com">shashwatsharma@carbonmfuel.com</a>
              <a href="mailto:mihirtomar@carbonmfuel.com">mihirtomar@carbonmfuel.com</a>
              <a href="mailto:carbonmtechnology@gmail.com">carbonmtechnology@gmail.com</a>
            </div>
            <div>
              <h3>Phone</h3>
              <a href="tel:+919373059882">+91 9373059882</a>
              <a href="tel:+919765766430">+91 9765766430</a>
            </div>
            <div>
              <h3>Registered office</h3>
              <p>
                W-54, Rakesh Kapoor Innovation Centre,
                <br />
                BITS Pilani, Pilani Campus,
                <br />
                Rajasthan 333031
              </p>
            </div>
            <div>
              <h3>Operations</h3>
              <a href="https://maps.app.goo.gl/JyPpnCRfzriT3wXVA" target="_blank" rel="noopener noreferrer">
                Shamirpet, Hyderabad, Telangana
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
