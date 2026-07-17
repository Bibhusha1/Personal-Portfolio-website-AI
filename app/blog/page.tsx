import type { Metadata } from "next";
import { Search } from "lucide-react";
import { BlogCard } from "@/components/sections/blog-card";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { categories, posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI marketing, SEO, automation, and digital growth insights from Digital Bibhusha."
};

export default function BlogPage() {
  const featured = posts[0];

  return (
    <>
      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <SectionHeading eyebrow="Blog" title="Insights for AI-powered digital growth" description="Practical articles on strategy, SEO, automation, content, paid ads, and smarter marketing systems." />
        <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm dark:border-white/10 dark:bg-slate-900">
          <Search className="text-slate-400" size={20} />
          <input aria-label="Search articles" placeholder="Search articles" className="w-full bg-transparent outline-none" />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button key={category} className="focus-ring rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200">
              {category}
            </button>
          ))}
        </div>
      </Section>

      <Section>
        <article className="glass grid gap-8 rounded-[2rem] p-7 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div className="rounded-[1.5rem] bg-gradient-to-br from-brand-blue via-brand-violet to-brand-cyan p-8 text-white">
            <p className="font-semibold uppercase tracking-[0.2em] text-white/75">Featured Article</p>
            <h2 className="mt-4 font-heading text-3xl font-bold">{featured.title}</h2>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-brand-blue">{featured.category}</p>
            <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{featured.excerpt}</p>
            <Button asChild href={`/blog/${featured.slug}`} className="mt-7 w-fit">Read More</Button>
          </div>
        </article>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <div className="grid gap-6 lg:grid-cols-3">
          {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
        <div className="mt-10 flex justify-center gap-2">
          {[1, 2, 3].map((page) => (
            <button key={page} className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white font-semibold dark:border-white/10 dark:bg-slate-900">{page}</button>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading title="Newsletter Signup" description="Get useful ideas on AI marketing, automation, SEO, and digital growth." />
          <form className="flex flex-col gap-3 rounded-full border border-slate-200 bg-white p-2 shadow-sm sm:flex-row dark:border-white/10 dark:bg-slate-900">
            <input aria-label="Email address" type="email" placeholder="Your email address" className="min-h-12 flex-1 rounded-full bg-transparent px-5 outline-none" />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </Section>
      <CTA />
    </>
  );
}
