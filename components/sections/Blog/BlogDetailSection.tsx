import Link from "next/link";
import type { BlogDetailData, BlogItem, BlogBlock } from "@/type/section";
import Img from "@/components/ui/Img";

function Block({ b }: { b: BlogBlock }) {
  if (b.type === "heading") return <h2>{b.text}</h2>;
  if (b.type === "quote") return <blockquote className="my-6 border-l-4 border-gold bg-white p-5 font-serif text-xl italic text-ink">“{b.text}”{b.author && ` — ${b.author}`}</blockquote>;
  if (b.type === "list") return <ul className="mt-3">{b.items?.map((x) => <li key={x}>{x}</li>)}</ul>;
  return <p className="mt-4">{b.text}</p>;
}

/** pages["blog-detail"].expand = "BlogListing.blogs" → `post` is one item of that array */
export default function BlogDetailSection({ data, post, blogs }: { data: BlogDetailData; post: BlogItem; blogs: BlogItem[] }) {
  const recent = blogs.filter((p) => p.slug !== post.slug).slice(0, data.recentLimit);
  const content = post.content ?? data.content;
  return (
    <section className="bg-cream pt-28 pb-20 text-ink">
      <div className="container-x grid gap-10 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <Link href={data.backLink} className="text-sm text-gold-dark hover:underline">{data.backText}</Link>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">{post.title}</h1>
          <p className="mt-3 text-sm text-black/50">{post.date} · {post.category} · {post.readTime}</p>
          <Img src={post.image} alt={post.imageAlt} className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
          <div className="prose-legal mt-8">
            <p className="text-lg">{post.excerpt}</p>
            {content.map((b, i) => <Block key={i} b={b} />)}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">{[...data.tags, post.category].map((t) => <span key={t} className="rounded-full border border-black/10 px-3 py-1 text-xs">#{t}</span>)}</div>
        </article>
        <aside className="space-y-6">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-serif text-xl font-bold">{data.recentTitle}</h3>
            <div className="mt-4 space-y-4">
              {recent.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="flex gap-3 hover:text-gold-dark">
                  <Img src={p.image} alt="" className="h-16 w-20 shrink-0 rounded-lg object-cover" />
                  <div><p className="text-sm font-semibold leading-snug">{p.title}</p><p className="text-xs text-black/45">{p.date}</p></div>
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-ink p-6 text-center text-cream">
            <h3 className="font-serif text-2xl">{data.ctaTitle}</h3>
            <p className="mt-2 text-sm text-cream/60">{data.ctaText}</p>
            <Link href={data.ctaBtnLink} className="btn-gold mt-4">{data.ctaBtnText}</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
