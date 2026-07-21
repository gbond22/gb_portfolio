"use client";

import { useState } from "react";
import { Spinner } from "./Spinner";

/**
 * Reusable native <video> embed with a themed frame and a loading spinner.
 * Uses a fixed 16:9 box (object-contain, so nothing is cropped) and is capped
 * at `maxWidth` and centered so it doesn't stretch on large screens.
 */
export function VideoPlayer({
  src,
  title,
  poster,
  maxWidth = 900,
  className = "",
}: {
  src: string;
  title: string;
  poster?: string;
  maxWidth?: number;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`mx-auto w-full ${className}`} style={{ maxWidth }}>
      <div className="relative aspect-video overflow-hidden rounded-xl border border-cream-200 bg-forest-800 shadow-sm">
        {!loaded && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Spinner label="Loading video…" />
          </div>
        )}
        <video
          src={src}
          poster={poster}
          title={title}
          controls
          preload="metadata"
          playsInline
          onLoadedData={() => setLoaded(true)}
          onCanPlay={() => setLoaded(true)}
          className="absolute inset-0 h-full w-full object-contain"
        >
          Your browser doesn’t support embedded video.{" "}
          <a href={src} className="underline">
            Download the video
          </a>
          .
        </video>
      </div>
    </div>
  );
}
