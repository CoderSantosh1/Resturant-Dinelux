import type { LocationData } from "@/type/section";
import { Icon } from "@/components/ui/Icons";

export default function LocationDetailsSection({ data }: { data: LocationData }) {
  return (
    <section className="container-x grid gap-8 py-16 lg:grid-cols-3">
      <div className="space-y-4">
        {data.items.map((it) => (
          <div key={it.title} className="card-dark flex gap-4 p-5"><Icon name={it.icon} className="h-6 w-6 shrink-0 text-gold" /><div><p className="font-semibold text-cream">{it.title}</p><p className="text-sm text-cream/60">{it.value}</p></div></div>
        ))}
        <a className="btn-gold w-full" target="_blank" rel="noreferrer" href={data.btnLink}>{data.btnText}</a>
      </div>
      <iframe title={data.mapTitle} loading="lazy" className="h-[420px] w-full rounded-3xl border border-white/10 lg:col-span-2 lg:h-full" src={data.embedUrl} />
    </section>
  );
}
