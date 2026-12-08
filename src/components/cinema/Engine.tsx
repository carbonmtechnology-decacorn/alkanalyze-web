import Link from "next/link";
import { proofPoints } from "@/data/story";

const CX = 440;
const CY = 300;
const R = 212;

const steps = [
  { label: "Waste mix changes", deg: -90 },
  { label: "Operating data", deg: -30 },
  { label: "YieldBoost control", deg: 30 },
  { label: "Product data", deg: 90 },
  { label: "Magnet recipe", deg: 150 },
  { label: "Cleaner oil", deg: 210 },
].map((s) => {
  const rad = (s.deg * Math.PI) / 180;
  const x = CX + R * Math.cos(rad);
  const y = CY + R * Math.sin(rad);
  const side = Math.abs(Math.cos(rad)) < 0.1 ? "mid" : Math.cos(rad) > 0 ? "right" : "left";
  return {
    ...s,
    x,
    y,
    tx: side === "mid" ? x : side === "right" ? x + 26 : x - 26,
    ty: side === "mid" ? (Math.sin(rad) < 0 ? y - 26 : y + 38) : y + 7,
    anchor: side === "mid" ? "middle" : side === "right" ? "start" : "end",
  };
});

export default function Engine() {
  return (
    <section className="cm-section cm-engine" id="technology">
      <div className="cm-wrap cm-engine-grid">
        <div className="cm-engine-copy">
          <h2 className="cm-h2">Two technologies, one loop that keeps improving.</h2>
          <p className="cm-lede">
            Waste plastic never arrives the same twice. YieldBoost adjusts the reactor to
            the feedstock in front of it, and Magnet adjusts its purification recipe to the
            oil that comes out. Every run strengthens the next one.
          </p>
          <div className="cm-engine-links">
            <Link href="/technology/yieldboost" className="cm-textlink">
              YieldBoost
            </Link>
            <Link href="/technology/magnet" className="cm-textlink">
              Magnet
            </Link>
          </div>
        </div>

        <figure className="cm-loop">
          <svg viewBox="0 0 880 600" role="img" aria-labelledby="loop-title">
            <title id="loop-title">
              The learning loop: waste mix changes, operating data, YieldBoost control,
              product data, Magnet recipe, cleaner oil, and back to the waste mix.
            </title>
            <circle className="cm-loop-ring" cx={CX} cy={CY} r={R} />
            <circle className="cm-loop-run" cx={CX} cy={CY} r={R} />
            {steps.map((s) => (
              <g key={s.label}>
                <circle className="cm-loop-dot" cx={s.x} cy={s.y} r="7" />
                <text x={s.tx} y={s.ty} textAnchor={s.anchor as "start" | "middle" | "end"} className="cm-loop-text">
                  {s.label}
                </text>
              </g>
            ))}
            <text x={CX} y="284" textAnchor="middle" className="cm-loop-core">
              Every run
            </text>
            <text x={CX} y="322" textAnchor="middle" className="cm-loop-core">
              strengthens
            </text>
            <text x={CX} y="360" textAnchor="middle" className="cm-loop-core">
              the next
            </text>
          </svg>
        </figure>
      </div>

      <div className="cm-wrap">
        <dl className="cm-proof">
          {proofPoints.map((p) => (
            <div key={p.label}>
              <dt>{p.value}</dt>
              <dd>{p.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
