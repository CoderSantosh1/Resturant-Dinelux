import Link from "next/link";
import type { EventsBlogData, EventItem, BlogItem } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";

function MiniCard({ href, image, title, date }: { href: string; image: string; title: string; date: string }) {
  return (
    <Link href={href} className="card-dark flex items-center gap-4 p-3 transition hover:border-gold/40">
      <Img src={image} alt={title} className="h-20 w-24 shrink-0 rounded-xl object-cover" />
      <div><p className="text-xs text-gold">{date}</p><h3 className="font-serif text-lg text-cream">{title}</h3></div>
    </Link>
  );
}

export default function EventsBlogSection({ data, events, blogs }: { data: EventsBlogData; events: EventItem[]; blogs: BlogItem[] }) {
  return (
    <section className="container-x grid gap-12 py-20 lg:grid-cols-2">
      <div>
        <SectionTitle align="left" eyebrow={data.eventsTagline} title={data.eventsTitle} />
        <div className="space-y-4">{events.map((e) => <MiniCard key={e.title} href={data.eventsLink} {...e} />)}</div>
      </div>
      <div>
        <SectionTitle align="left" eyebrow={data.blogTagline} title={data.blogTitle} />
        <div className="space-y-4">{blogs.slice(0, data.blogLimit).map((p) => <MiniCard key={p.slug} href={`/blog/${p.slug}`} {...p} />)}</div>
      </div>
    </section>
  );
}
