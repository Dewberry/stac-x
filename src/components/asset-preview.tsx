"use client";

import { useEffect, useRef, useState } from "react";

/**
 * An image asset inline, with an honest fallback: the assets live in a
 * private bucket, so the image fails when the server has no credentials,
 * when the catalog points at a file that was never uploaded, or when the
 * proxy in front drops the redirect to S3. An img element can't tell these
 * apart, so the message doesn't guess: it reads as a missing preview, not as
 * a broken page, and doesn't blame the bucket for what may be the server.
 */
export function Thumbnail({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // The page is server rendered, so the image can fail before React attaches
  // onError. Check the element's own state once mounted.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) {
    return (
      <div className="sx-thumb-missing">
        {"Preview unavailable. The image couldn't be loaded. Reloading the page may help."}
      </div>
    );
  }
  // A plain img: the source is a redirect to a presigned URL of unknown size.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} className="sx-thumb" loading="lazy" onError={() => setFailed(true)} />;
}
