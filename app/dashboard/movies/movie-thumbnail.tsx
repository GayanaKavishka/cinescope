"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

interface MovieThumbnailprops {
  title: string;
  poster: string;
}

export default function MovieThumbnail({ title, poster }: MovieThumbnailprops) {
  const [posterUrl, setPosterUrl] = useState(poster ?? "/placeholder.svg");

  const handleImageError = useCallback(() => {
    setPosterUrl("/placeholder.svg");
  }, []);
  return (
    <Image
      src={posterUrl}
      alt={title}
      width={28}
      height={40}
      className="h-10 rounded object-cover"
      onError={handleImageError}
    />
  );
}
