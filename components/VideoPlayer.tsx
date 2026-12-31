"use client";

import { useRef, useState, type ReactNode } from "react";

// A YouTube video that loads only when the reader presses play. Until then it's our own self-hosted
// thumbnail, so the page stays fast and the reader's browser doesn't contact YouTube (or get
// YouTube cookies) unless they choose to watch. Plays from youtube-nocookie.com, YouTube's
// privacy-enhanced embed.
//
// Chapters show as an "In this video" list under the caption; choosing one plays from that point.
// The list is real text in the page's HTML, matching the Clip markup Google uses for key moments.
export default function VideoPlayer({
  youtubeId,
  title,
  thumbnail,
  durationLabel,
  caption,
  chapters = [],
}: {
  youtubeId: string;
  title: string;
  thumbnail: string;
  durationLabel: string;
  caption?: ReactNode;
  chapters?: { time: string; name: string; start: number }[];
}) {
  const [start, setStart] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const playing = start !== null;

  function playFrom(seconds: number) {
    setStart(seconds);
    frameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <>
      <div ref={frameRef} className="video-frame">
        {playing ? (
          <iframe
            // A new start time reloads the player at that point.
            key={start}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&start=${start}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => playFrom(0)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumbnail} alt="" />
            <span className="video-play">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play video, {durationLabel}
            </span>
            <span className="sr-only">: {title}</span>
          </button>
        )}
      </div>

      {caption}

      {chapters.length > 0 && (
        <>
          <p className="video-chapters-label"><strong>In this video</strong></p>
          <ol className="video-chapters">
            {chapters.map((chapter) => (
              <li key={chapter.time}>
                <button type="button" onClick={() => playFrom(chapter.start)}>
                  <span>{chapter.time}</span> {chapter.name}
                  <span className="sr-only"> (play from {chapter.time})</span>
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
    </>
  );
}
