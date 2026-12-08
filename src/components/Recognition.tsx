import { ArrowUpRight } from "lucide-react";
import { achievements, newsFeatures } from "@/data/recognition";
export default function Recognition({ full = false }: { full?: boolean }) {
  return (
    <section id="recognition" className="recognition-section">
      <div className="field-wrap">
        <div className="section-topline">
          <span>Recognition & news</span>
          <span>Independent sources. Real progress.</span>
        </div>
        <div className="section-title-row">
          <h2>
            Our work.
            <br />
            <em>In the spotlight.</em>
          </h2>
          <p>
            Programme wins, founder recognition and published coverage of
            CarbonM.
          </p>
        </div>
        <div className="recognition-columns">
          <div>
            <h3 className="recognition-column-title">Achievements</h3>
            {achievements.map((a) => (
              <a
                className="recognition-row"
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                key={a.title}
              >
                <span className="technical-label">
                  {a.year} / {a.organisation}
                </span>
                <h4>
                  {a.title}
                  <ArrowUpRight aria-hidden="true" />
                </h4>
                <p>{a.description}</p>
                <span className="recognition-source">{a.source} ↗</span>
              </a>
            ))}
          </div>
          <div>
            <h3 className="recognition-column-title">In the news</h3>
            {(full ? newsFeatures : newsFeatures.slice(0, 3)).map((n) => (
              <a
                className="recognition-row"
                href={n.href}
                target="_blank"
                rel="noopener noreferrer"
                key={n.href}
              >
                <span className="technical-label">{n.publisher}</span>
                <h4>
                  {n.title}
                  <ArrowUpRight aria-hidden="true" />
                </h4>
                <p>{full ? n.description : n.label}</p>
                <span className="recognition-source">
                  Read the original coverage ↗
                </span>
              </a>
            ))}
          </div>
        </div>
        {!full && (
          <a className="field-link" href="/news">
            All wins & news <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
