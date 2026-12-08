import Link from "next/link";
import { achievements, newsFeatures } from "@/data/recognition";

export default function Recognition({ full = false }: { full?: boolean }) {
  const news = full ? newsFeatures : newsFeatures.slice(0, 3);
  return (
    <section id="recognition" className="cm-section cm-recog">
      <div className="cm-wrap">
        <header className="cm-head">
          <h2 className="cm-h2">Recognised by industry and the press.</h2>
        </header>
        <div className="cm-recog-grid">
          <div>
            <h3 className="cm-h3">Programmes and awards</h3>
            {achievements.map((a) => (
              <a
                className="cm-recog-row"
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                key={a.title}
              >
                <span className="cm-recog-meta">
                  {a.year}, {a.organisation}
                </span>
                <strong>{a.title}</strong>
                <span>{a.description}</span>
              </a>
            ))}
          </div>
          <div>
            <h3 className="cm-h3">In the news</h3>
            {news.map((n) => (
              <a
                className="cm-recog-row"
                href={n.href}
                target="_blank"
                rel="noopener noreferrer"
                key={n.href}
              >
                <span className="cm-recog-meta">
                  {n.publisher}, {n.label}
                </span>
                <strong>{n.title}</strong>
                <span>{n.description}</span>
              </a>
            ))}
          </div>
        </div>
        {!full && (
          <Link className="cm-textlink" href="/news">
            All awards and news
          </Link>
        )}
      </div>
    </section>
  );
}
