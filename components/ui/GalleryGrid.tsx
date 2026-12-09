"use client";
import { useEffect, useState } from "react";
import type { GalleryItem } from "@/type/section";
import Img from "./Img";
import { Close, Arrow } from "./Icons";

export default function GalleryGrid({ images }: { images: GalleryItem[] }) {
  const [i, setI] = useState(-1);
  const n = images.length;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (i < 0) return;
      if (e.key === "Escape") setI(-1);
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [i, n]);
  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 lg:columns-4 [&>*]:mb-3">
        {images.map((im, idx) => (
          <button key={im.src + idx} onClick={() => setI(idx)} className="group relative block w-full overflow-hidden rounded-xl">
            <Img src={im.src} alt={im.alt} className={`w-full object-cover transition duration-500 group-hover:scale-110 ${idx % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}`} />
            <span className="absolute inset-0 grid place-items-center bg-ink/50 text-3xl text-gold-light opacity-0 transition group-hover:opacity-100">+</span>
          </button>
        ))}
      </div>
      {i >= 0 && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4" onClick={() => setI(-1)}>
          <button className="absolute right-4 top-4 rounded-full p-2 text-white hover:text-gold-light" aria-label="Close"><Close className="h-8 w-8" /></button>
          <button className="absolute left-2 rounded-full bg-white/10 p-3 text-white sm:left-6" onClick={(e) => { e.stopPropagation(); setI((i - 1 + n) % n); }} aria-label="Previous"><Arrow className="h-6 w-6 rotate-180" /></button>
          <Img src={images[i].src} alt={images[i].alt} className="max-h-[85vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="absolute right-2 rounded-full bg-white/10 p-3 text-white sm:right-6" onClick={(e) => { e.stopPropagation(); setI((i + 1) % n); }} aria-label="Next"><Arrow className="h-6 w-6" /></button>
          <p className="absolute bottom-4 text-sm text-white/70">{i + 1} / {n}</p>
        </div>
      )}
    </>
  );
}
