"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { magnetResults } from "@/data/story";

export default function MagnetProof() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section className="cm-section cm-proofsec" id="magnet">
      <div className="cm-wrap">
        <header className="cm-head">
          <h2 className="cm-h2">Same oil, before and after Magnet.</h2>
          <p className="cm-lede">
            Dark pyrolysis oil goes in. Clear amber oil comes out, tested by an NABL
            accredited laboratory.
          </p>
        </header>

        <div className="cm-proofgrid" ref={ref}>
          <figure className="cm-bottles">
            <Image
              src="/magnet-comparison.webp"
              alt="Two laboratory bottles of the same oil: dark untreated pyrolysis oil on the left and clear amber oil after Magnet on the right"
              width={1280}
              height={882}
              sizes="(min-width:1100px) 52vw, 100vw"
            />
            <figcaption>
              <span>Before Magnet</span>
              <span>After Magnet</span>
            </figcaption>
          </figure>

          <div className="cm-results">
            {magnetResults.map((r, i) => {
              const ratio = Math.max(r.after / r.before, 0.04);
              return (
                <div key={r.name} className="cm-result">
                  <div className="cm-result-top">
                    <span>{r.name}</span>
                    <strong>{r.change}</strong>
                  </div>
                  <div className="cm-bar" data-on={inView}>
                    <i className="cm-bar-before" />
                    <i
                      className="cm-bar-after"
                      style={{ ["--w" as string]: `${ratio * 100}%`, transitionDelay: `${i * 120}ms` }}
                    />
                  </div>
                  <p>
                    {r.before} to {r.after} {r.unit}
                  </p>
                </div>
              );
            })}
            <p className="cm-source">
              Results from Macana Analytical Laboratory, an NABL accredited laboratory.
            </p>
            <Link href="/technology/magnet" className="cm-textlink">
              Read about Magnet
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
