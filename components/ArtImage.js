"use client";

import { useState } from "react";

export default function ArtImage({ name, alt, className = "" }) {
  const [missing, setMissing] = useState(false);
  const src = `/images/${name}`;

  if (missing) {
    return (
      <div className={`art-placeholder ${className}`}>
        drop image at public/images/{name}
      </div>
    );
  }

  return (
    <img
      className={`art ${className}`}
      src={src}
      alt={alt}
      onError={() => setMissing(true)}
    />
  );
}
