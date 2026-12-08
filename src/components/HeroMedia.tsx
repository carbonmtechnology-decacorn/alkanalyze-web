"use client";

import { useWantsVideo } from "@/lib/useWantsVideo";

/** Full-bleed photo (and optional looping clip) behind a page header. */
export default function HeroMedia({ image, video }: { image: string; video?: string }) {
  const wantsVideo = useWantsVideo();
  return (
    <div className="cm-hero-media" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" className="cm-hero-media-img" fetchPriority="high" />
      {video && wantsVideo && (
        <video className="cm-hero-media-video" src={video} poster={image} autoPlay muted loop playsInline preload="metadata" />
      )}
    </div>
  );
}
