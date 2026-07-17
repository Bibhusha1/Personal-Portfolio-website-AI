import type { Metadata } from "next";
import { Facebook, Linkedin, Mail, Twitter } from "lucide-react";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/sections/blog-card";
import { CTA } from "@/components/sections/cta";
import { Section } from "@/components/ui/section";
import { brand, posts } from "@/lib/data";
import { readingTime } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date
    }
  };
}

export default async function SingleBlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <article className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-blue">{post.category}</p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-slate-950 sm:text-6xl dark:text-white">{post.title}</h1>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <span>By {brand.person}</span>
            <span>{new Date(post.date).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })}</span>
            <span>{readingTime(post.body)} min read</span>
          </div>
        </article>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_220px]">
          <article className="prose prose-lg max-w-none text-slate-700 dark:prose-invert dark:text-slate-200">
            {post.body.split(". ").map((paragraph) => (
              <p key={paragraph} className="mb-6 leading-8">{paragraph.endsWith(".") ? paragraph : `${paragraph}.`}</p>
            ))}
          </article>
          <aside>
            <div className="sticky top-28 rounded-3xl border border-slate-200 p-5 dark:border-white/10">
              <p className="font-heading font-bold">Share</p>
              <div className="mt-4 flex gap-3">
                {[Linkedin, Twitter, Facebook, Mail].map((Icon, index) => (
                  <a key={index} href="#" aria-label="Share article" className="focus-ring grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-200">
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-blue">Related Articles</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-slate-950 dark:text-white">Keep learning</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {related.map((item) => <BlogCard key={item.slug} post={item} />)}
        </div>
      </Section>
      <CTA />
    </>
  );
}
