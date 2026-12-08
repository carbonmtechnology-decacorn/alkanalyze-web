"use client";

import Link from "next/link";
import { useState } from "react";
import ChainField from "./ChainField";
import { filmAssets } from "@/data/story";

export default function Hero() {
  const [stillMissing, setStillMissing] = useState(false);

  return (
    <section className="cm-hero" id="top">
      <div className="cm-hero-media" aria-hidden="true">
        {filmAssets.stills && !stillMissing && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/film/stage-1.jpg"
            alt=""
            className="cm-hero-still"
            fetchPriority="high"
            onError={() => setStillMissing(true)}
          />
        )}
        {filmAssets.hero && (
          <video
            className="cm-hero-video"
            src="/film/hero.mp4"
            poster="/film/stage-1.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        )}
        <ChainField stage={0.35} className="cm-hero-chains" intensity={filmAssets.hero ? 0.6 : 1} />
        <div className="cm-hero-shade" />
      </div>

      <div className="cm-hero-inner">
        <p className="cm-hero-kicker">CarbonM FuelMax Technology, est. 2025</p>
        <h1 className="cm-hero-title">
          <span className="cm-line">
            <span>Plastic waste,</span>
          </span>
          <span className="cm-line">
            <span>rebuilt as specialty</span>
          </span>
          <span className="cm-line">
            <span>chemicals and SAF.</span>
          </span>
        </h1>
        <p className="cm-hero-sub">
          We turn mixed plastic that was heading for landfill into clean precursor oils,
          FuelMax and NovaNaph, and refine them toward the chemicals and sustainable
          aviation fuel of tomorrow.
        </p>
        <div className="cm-hero-actions">
          <Link href="#process" className="cm-btn">
            See how it works
          </Link>
          <Link href="/contact" className="cm-btn cm-btn-ghost">
            Talk to us
          </Link>
        </div>
      </div>

      <div className="cm-hero-foot">
        <span>Magnet purification, patent filed</span>
        <span>YieldBoost process intelligence</span>
        <span>Scroll to follow the carbon</span>
      </div>
    </section>
  );
}
