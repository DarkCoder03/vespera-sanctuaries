import { useState } from "react";
import { FALLBACK_IMAGE } from "../data/sanctuaries";

export default function LuxuryImage({
  src,
  alt = "",
  className = "",
  wrapperClassName = "",
  loading = "lazy",
}) {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <div
      className={`relative overflow-hidden bg-[#E6E3DC] ${wrapperClassName}`}
    >
      {!loaded && <div className="absolute inset-0 vespera-shimmer" />}
      <img
        src={imgSrc}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (imgSrc !== FALLBACK_IMAGE) {
            setImgSrc(FALLBACK_IMAGE);
          }
          setLoaded(true);
        }}
        className={`transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </div>
  );
}