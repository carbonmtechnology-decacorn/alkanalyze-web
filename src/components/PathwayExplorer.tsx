"use client";
import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { pathways } from "@/data/pathways";
import PathwayVisual from "./PathwayVisual";

export default function PathwayExplorer() {
  const [active, setActive] = useState(0);
  return (
    <section id="pathways" className="pathway-section">
      <div className="field-wrap">
        <div className="section-topline">
          <span>04 / The destination</span>
          <span>Four routes. Different requirements.</span>
        </div>
        <div className="section-title-row">
          <h2>
            <a href="#pathway-controls" className="pathway-heading-link">
              Choose the
              <br />
              <em>pathway.</em>
              <ArrowDown aria-hidden="true" />
            </a>
          </h2>
          <p>
            Open a pathway to explore its products, development status and
            qualification requirements. Each route has its own page.
          </p>
        </div>
        <nav
          id="pathway-controls"
          className="pathway-tabs"
          aria-label="Carbon pathways"
        >
          {pathways.map((p, i) => (
            <a
              key={p.slug}
              id={`pathway-tab-${p.slug}`}
              href={`/pathways/${p.slug}`}
              data-preview={active === i}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span>0{i + 1}</span>
              <strong>{p.code}</strong>
              <span>{p.name}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
        {pathways.map((p, i) => (
          <div
            key={p.slug}
            id={`pathway-panel-${p.slug}`}
            hidden={active !== i}
            className={`pathway-panel route-${p.slug}`}
            aria-label={`${p.code} preview`}
          >
            <div className="pathway-media">
              {active === i && <PathwayVisual pathway={p} />}
              <span className="pathway-word" aria-hidden="true">
                {p.word}
              </span>
            </div>
            <div className="pathway-copy">
              <span className="technical-label">{p.category}</span>
              <h3>{p.intro}</h3>
              <p>{p.description}</p>
              <a href={`/pathways/${p.slug}`} className="field-link">
                Explore {p.code}
                <ArrowUpRight aria-hidden="true" />
              </a>
              <span className="pathway-status">
                {p.slug === "p2jet"
                  ? "SAF development / certification and pathway eligibility pending"
                  : "Application-specific qualification required"}
              </span>
            </div>
          </div>
        ))}
        <div className="pathway-index" aria-label="All pathway pages">
          {pathways.map((p) => (
            <a key={p.slug} href={`/pathways/${p.slug}`}>
              {p.code} overview <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
