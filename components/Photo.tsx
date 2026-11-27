import { localImageSize } from "@/lib/images";

/**
 * A photograph with an optional caption. Plain <img> (next/image's optimiser
 * isn't available in a static export); dimensions are read from the file at
 * build time so the page doesn't shift while it loads.
 */
export function Photo({
  src,
  alt,
  caption,
  className = "wide",
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
}) {
  const size = localImageSize(src);
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={size?.width}
        height={size?.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
