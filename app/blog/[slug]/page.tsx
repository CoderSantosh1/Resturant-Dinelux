import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import BlogDetailSection from "@/components/sections/Blog/BlogDetailSection";

const sections = data.categories.Restaurant.sections;
// pages["blog-detail"].expand = "BlogListing.blogs"
const blogs = sections.BlogListing.variants.DineLuxBlogListing1.blogs;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function BlogDetail({ params }: Props) {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  if (!post) notFound();
  return <BlogDetailSection data={sections.BlogDetail.variants.DineLuxBlogDetail1} post={post} blogs={blogs} />;
}
