"use client";
import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/** next/image with a skeleton until the photo has actually loaded */
export function Img({ className = "", ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <span aria-hidden className="skeleton absolute inset-0" />}
      <Image {...props} onLoad={() => setLoaded(true)} className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`} />
    </>
  );
}
