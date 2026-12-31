import VideoPlayer from "./VideoPlayer";
import { chapterRanges, videoThumbnail, type GuideVideo } from "@/lib/guide-videos";

const BASE_URL = "https://www.compoundingwins.com";

// A guide's video, between the table of contents and the tips, with VideoObject structured data so
// Google can show it in search results. Each chapter is added as a Clip (name, start, end and a link
// to that moment), which Google uses to show "key moments" for the page. Videos are listed in
// lib/guide-videos.ts.
export default function GuideVideoSection({ video }: { video: GuideVideo }) {
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  const chapters = chapterRanges(video);

  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [`${BASE_URL}${videoThumbnail(video)}`, `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: watchUrl,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    ...(chapters.length > 0 && {
      hasPart: chapters.map((chapter) => ({
        "@type": "Clip",
        name: chapter.name,
        startOffset: chapter.start,
        endOffset: chapter.end,
        url: `${watchUrl}&t=${chapter.start}s`,
      })),
    }),
  };

  return (
    <section id="guide-video" className="guide-video" aria-label="Watch the video">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <VideoPlayer
        youtubeId={video.youtubeId}
        title={video.title}
        thumbnail={videoThumbnail(video)}
        durationLabel={video.durationLabel}
        chapters={chapters}
        caption={
          <p>
            <strong>{video.title}.</strong>{" "}
            <a href={watchUrl} target="_blank" rel="noopener noreferrer">
              Watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        }
      />
    </section>
  );
}
