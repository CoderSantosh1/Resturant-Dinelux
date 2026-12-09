
import Link from "next/link";
import type { EventsBlogData, BlogItem } from "@/type/section";
import Img from "@/components/ui/Img";

function FeaturedCard({ blog }: { blog: BlogItem }) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group block overflow-hidden rounded-xl border border-[#e8e1d3] bg-[#fffefa] p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative overflow-hidden rounded-lg">
        <Img
          src={blog.image}
          alt={blog.title}
          className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[260px]"
        />

        <span className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-full bg-[#b99548] px-4 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
          {blog.date}
        </span>
      </div>

      <div className="px-1 pb-2 pt-4">
        <h3 className="font-serif text-xl font-bold text-[#292820] transition-colors group-hover:text-[#ad8840] sm:text-2xl">
          {blog.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#666257]">
          Discover the latest stories, culinary inspirations and experiences
          from our kitchen.
        </p>

        <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#b18e45]">
          Read Story <span>→</span>
        </span>
      </div>
    </Link>
  );
}

function MiniCard({ blog }: { blog: BlogItem }) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group flex items-center gap-3 rounded-xl border border-[#e8e1d3] bg-[#fffefa] p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:gap-4"
    >
      <div className="h-24 w-28 shrink-0 overflow-hidden rounded-lg sm:h-28 sm:w-36">
        <Img
          src={blog.image}
          alt={blog.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      <div className="min-w-0">
        <p className="mb-1 text-[10px] font-medium text-[#b18e45] sm:text-xs">
          {blog.date}
        </p>

        <h3 className="line-clamp-2 font-serif text-base font-bold leading-snug text-[#292820] transition-colors group-hover:text-[#ad8840] sm:text-lg">
          {blog.title}
        </h3>

        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#666257]">
          Discover more about this story and explore our latest updates.
        </p>

        <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#b18e45]">
          Read Story →
        </span>
      </div>
    </Link>
  );
}

export default function EventsBlogSection({
  data,
  blogs,
}: {
  data: EventsBlogData;
  blogs: BlogItem[];
}) {
  const visibleBlogs = blogs.slice(0, data.blogLimit);
  const featuredBlog = visibleBlogs[0];
  const miniBlogs = visibleBlogs.slice(1, 4);

  if (!featuredBlog) return null;

  return (
    <section className="bg-[#f8f7f1] py-16 sm:py-20">
      <div className="container-x mx-auto">

        {/* Section Header */}
        <div className="mb-9 flex items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b18e45] sm:text-xs">
                {data.blogTagline}
              </span>
              <span className="h-px w-9 bg-[#b18e45]" />
            </div>

            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#25241f] sm:text-4xl">
              {data.blogTitle}
            </h2>
          </div>

          <Link
            href="/blog"
            className="shrink-0 rounded-lg border border-[#c5a66a] px-4 py-2 text-[11px] font-medium text-[#292820] transition-all hover:bg-[#b99548] hover:text-white sm:px-5 sm:text-xs"
          >
            View All Stories <span className="ml-1">→</span>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">

          {/* Featured Blog */}
          <FeaturedCard blog={featuredBlog} />

          {/* Small Blog Cards */}
          <div className="flex flex-col gap-4">
            {miniBlogs.map((blog) => (
              <MiniCard key={blog.slug} blog={blog} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
