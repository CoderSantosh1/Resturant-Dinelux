"use client";
import { useState, type ImgHTMLAttributes } from "react";

export default function Img({ src, alt = "", className = "", ...rest }: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const [err, setErr] = useState(false);
  if (err || !src) return <div role="img" aria-label={alt} className={`img-fallback ${className}`} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setErr(true)} className={className} {...rest} />;
}
