import Link from "next/link";
import type { SitemapData, BlogItem } from "@/type/section";

export default function SitemapListSection({ data, blogs }: { data: SitemapData; blogs: BlogItem[] }) {
  const groups = [...data.groups, { title: data.blogGroupTitle, links: blogs.map((b) => ({ label: b.title, url: `/blog/${b.slug}` })) }];
  return (
    <section className="bg-cream py-16">
      <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g) => (
          <div key={g.title} className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-ink">{g.title}</h2>
            <ul className="mt-4 space-y-2">{g.links.map((l) => <li key={l.url}><Link href={l.url} className="text-sm text-black/60 hover:text-gold-dark">→ {l.label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
