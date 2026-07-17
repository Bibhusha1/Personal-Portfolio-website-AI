import { CalendarDays, Clock } from "lucide-react";
import Link from "next/link";
import { readingTime } from "@/lib/utils";

export function BlogCard({ post }: { post: { slug: string; title: string; category: string; date: string; excerpt: string; body: string } }) {
  return (
    <article className="glass h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1">
      <p className="mb-4 inline-flex rounded-full bg-brand-blue/10 px-3 py-1 text-sm font-semibold text-brand-blue dark:bg-brand-cyan/10 dark:text-brand-cyan">
        {post.category}
      </p>
      <h3 className="font-heading text-xl font-bold leading-snug text-slate-950 dark:text-white">
        <Link href={`/blog/${post.slug}`} className="focus-ring rounded-sm">
          {post.title}
        </Link>
      </h3>
      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-2"><CalendarDays size={16} /> {new Date(post.date).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</span>
        <span className="flex items-center gap-2"><Clock size={16} /> {readingTime(post.body)} min read</span>
      </div>
    </article>
  );
}
