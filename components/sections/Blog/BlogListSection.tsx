import Link from "next/link";
import type { BlogListingData } from "@/type/section";
import Img from "@/components/ui/Img";

export default function BlogListSection({ data }: { data: BlogListingData }) {
  return (
    <section className="bg-cream py-16">
      <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.blogs.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="aspect-[16/10] overflow-hidden"><Img src={p.image} alt={p.imageAlt} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" /></div>
            <div className="p-6">
              <div className="flex items-center justify-between text-xs"><span className="rounded-full bg-gold/15 px-3 py-1 font-medium text-gold-dark">{p.category}</span><span className="text-black/45">{p.date}</span></div>
              <h2 className="mt-3 font-serif text-xl font-bold text-ink group-hover:text-gold-dark">{p.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-black/60">{p.excerpt}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-gold-dark">{data.readMoreText}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
