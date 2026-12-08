"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import ChainField from "./ChainField";
import { filmAssets, stages } from "@/data/story";

const N = stages.length;
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

// The film is ~12 MB, so only wide screens that allow motion and are not on data saver load it.
const VIDEO_QUERY = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";
const subscribeVideo = (cb: () => void) => {
  const mq = window.matchMedia(VIDEO_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const wantsVideo = () =>
  window.matchMedia(VIDEO_QUERY).matches &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

/**
 * A pinned film that plays as you scroll. Each stage has its own still in
 * /film/stage-N.jpg and the full sequence can be one video at /film/process.mp4.
 * If neither file exists the animated carbon chains carry the scene alone,
 * so the section never looks empty.
 */
export default function ProcessFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef(0);
  const progressRef = useRef(0);
  const [active, setActive] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [missing, setMissing] = useState<Record<number, boolean>>({});
  const showVideo = useSyncExternalStore(subscribeVideo, wantsVideo, () => false) && filmAssets.video;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let ticking = false;

    const measure = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = clamp(-rect.top / total, 0, 1);
      progressRef.current = p;
      stageRef.current = clamp(p * N - 0.5, 0, N - 1);
      const next = Math.min(N - 1, Math.floor(p * N));
      setActive((cur) => (cur === next ? cur : next));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(measure);
      }
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scrub the video toward the scroll position, easing so it never jumps.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoReady) return;
    let raf = 0;
    const loop = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        const target = progressRef.current * (video.duration - 0.05);
        const diff = target - video.currentTime;
        if (Math.abs(diff) > 0.02) video.currentTime += diff * 0.18;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [videoReady]);

  const jumpTo = useCallback((index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const total = section.offsetHeight - window.innerHeight;
    const top = section.offsetTop + ((index + 0.5) / N) * total;
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  const stage = stages[active];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="cm-film"
      aria-label="How CarbonM turns plastic waste into specialty chemicals and SAF"
      style={{ height: `${N * 90}vh` }}
    >
      <div className="cm-film-stick">
        <div className="cm-film-media" aria-hidden="true">
          {stages.map((s, i) =>
            !filmAssets.stills || missing[i] ? null : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.id}
                src={`/film/stage-${i + 1}.jpg`}
                alt=""
                className="cm-film-still"
                data-on={i === active}
                loading={i === 0 ? "eager" : "lazy"}
                onError={() => setMissing((m) => ({ ...m, [i]: true }))}
              />
            ),
          )}
          {showVideo && (
            <video
              ref={videoRef}
              className="cm-film-video"
              data-ready={videoReady}
              src="/film/process.mp4"
              muted
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              onError={() => setVideoReady(false)}
            />
          )}
          <div className="cm-film-tone" data-stage={stage.id} />
          <ChainField stageRef={stageRef} className="cm-film-chains" intensity={videoReady ? 0.55 : 1} />
          <div className="cm-film-vignette" />
        </div>

        <div className="cm-film-copy">
          <p className="cm-film-count" aria-hidden="true">
            <span>{String(active + 1).padStart(2, "0")}</span>
            <span>{String(N).padStart(2, "0")}</span>
          </p>
          <div key={stage.id} className="cm-film-text">
            {stage.inDevelopment && <span className="cm-chip">In development</span>}
            <h2 className="cm-film-title">{stage.title}</h2>
            <p className="cm-film-body">{stage.body}</p>
            {stage.facts && (
              <ul className="cm-facts">
                {stage.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
            <Link href={stage.href} className="cm-textlink">
              {stage.linkLabel}
            </Link>
          </div>
        </div>

        <p className="cm-film-chain" key={`chain-${stage.id}`} aria-live="polite">
          {stage.chain}
        </p>

        <nav className="cm-rail" aria-label="Process stages">
          {stages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="cm-rail-item"
              data-state={i === active ? "on" : i < active ? "done" : "next"}
              aria-current={i === active ? "step" : undefined}
              onClick={() => jumpTo(i)}
            >
              <span className="cm-rail-bar" />
              <span className="cm-rail-name">{s.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
