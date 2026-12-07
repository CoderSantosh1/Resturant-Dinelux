import type { MapData } from "@/type/section";

export default function MapSection({ data }: { data: MapData }) {
  return (
    <section className="container-x pb-16">
      <iframe title={data.title} className="h-80 w-full rounded-3xl border border-white/10 grayscale invert-[.9]" loading="lazy" src={data.embedUrl} />
    </section>
  );
}
