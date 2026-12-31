import type { CSSProperties } from "react";
import type { TipImage } from "@/lib/tip-image";
import SIZES from "@/lib/tip-image-sizes.json";
import TipImageCarousel from "./TipImageCarousel";

// A tip's screenshots & GIFs, with captions. Plain <img>, not next/image, so animated GIFs keep
// playing. Lazy, so big files don't slow the top of the page.
//
// lib/tip-image-sizes.json holds the pixel size of the images uploaded so far. Where the size is
// known, the space is held open before the image loads (so the page doesn't jump) & the image is
// never stretched past its real size, which is what makes screenshots blurry. Images added later
// work without an entry: app/site.css caps their height instead.

const TALL_WIDTH = 340; // phone screenshots

function sizeOf(url: string) {
  const size = (SIZES as Record<string, number[]>)[url.split("/").pop() ?? ""];
  return size ? { width: size[0], height: size[1], tall: size[1] / size[0] > 1.25 } : null;
}

function Picture({ image, alt, inRow = false }: { image: TipImage; alt: string; inRow?: boolean }) {
  const size = sizeOf(image.url);
  const shown = size && Math.min(size.width, size.tall ? TALL_WIDTH : size.width);
  const row: CSSProperties = { flexBasis: `min(${size ? Math.min(size.tall ? 300 : 560, size.width) : 420}px, 86%)` };
  return (
    <figure style={inRow ? row : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.url}
        alt={alt}
        width={size?.width}
        height={size?.height}
        style={!inRow && shown ? { width: shown } : undefined}
        className={size ? undefined : "size-unknown"}
        loading="lazy"
        decoding="async"
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

export default function TipImages({ images, tipTitle }: { images: TipImage[]; tipTitle: string }) {
  if (images.length === 0) return null;
  if (images.length === 1) return <Picture image={images[0]} alt={images[0].alt || tipTitle} />;
  return (
    <TipImageCarousel label={`Images for: ${tipTitle}`}>
      {images.map((image, i) => (
        <Picture key={image.url} image={image} alt={image.alt || `${tipTitle}, image ${i + 1}`} inRow />
      ))}
    </TipImageCarousel>
  );
}
