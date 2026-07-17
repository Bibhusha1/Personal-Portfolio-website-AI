import type { Metadata } from "next";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { CTA } from "@/components/sections/cta";
import { ValuesList } from "@/components/sections/home-sections";
import { Stats } from "@/components/sections/stats";
import { Section, SectionHeading } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Bibhusha Bajracharya, AI Marketing Expert & Consultant behind Digital Bibhusha."
};

export default function AboutPage() {
  return (
    <>
      <Section className="overflow-hidden bg-slate-50 dark:bg-slate-900/40">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-brand-blue">About Digital Bibhusha</p>
            <h1 className="font-heading text-4xl font-extrabold leading-tight text-slate-950 sm:text-6xl dark:text-white">
              Practical AI marketing guidance for businesses ready to grow.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Bibhusha Bajracharya helps businesses combine strategy, creativity, automation, and analytics into digital marketing systems that feel clear and measurable.
            </p>
          </div>
          <div className="glass rounded-[2rem] p-5">
            <div className="relative flex aspect-[4/5] items-end overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blue-100 via-white to-cyan-100 p-8 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950">
              <Image
                src="/bibhusha-portrait.jpg"
                alt="Portrait of Bibhusha Bajracharya"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="relative rounded-3xl bg-white/80 p-6 shadow-premium backdrop-blur-xl dark:bg-slate-950/70">
                <p className="font-heading text-2xl font-bold text-slate-950 dark:text-white">Bibhusha Bajracharya</p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">AI Marketing Expert & Consultant</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Stats />
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <div className="grid gap-8 lg:grid-cols-3">
          {[
            {
              title: "Mission",
              copy: "Make advanced marketing and AI automation practical, ethical, and useful for growing businesses.",
              Icon: ShieldCheck
            },
            {
              title: "Vision",
              copy: "A business landscape where small and growing brands use intelligent systems with confidence.",
              Icon: Award
            },
            {
              title: "Experience",
              copy: "Hands-on consulting across SEO, content, paid media, automation, analytics, and brand strategy.",
              Icon: GraduationCap
            }
          ].map(({ title, copy, Icon }) => (
            <div key={title} className="glass rounded-3xl p-7">
              <Icon className="text-brand-blue" />
              <h2 className="mt-5 font-heading text-2xl font-bold text-slate-950 dark:text-white">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Skills" title="Strategy backed by execution" description="Core strengths include AI workflow design, SEO strategy, content systems, paid campaign planning, email nurturing, analytics dashboards, and conversion-focused messaging." />
            <ValuesList />
          </div>
          <div className="glass rounded-3xl p-7">
            <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white">Timeline</h2>
            <div className="mt-6 grid gap-6">
              {["Built digital marketing foundations across SEO and content.", "Expanded into paid acquisition, automation, and analytics.", "Specialized in AI-assisted strategy and practical marketing systems."].map((item, index) => (
                <div key={item} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-bold text-white">{index + 1}</span>
                  <p className="leading-7 text-slate-600 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
            <h2 className="mt-10 font-heading text-2xl font-bold text-slate-950 dark:text-white">Education & Certifications</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
              Continuous professional development in digital marketing, analytics, AI tools, automation, SEO, and campaign strategy.
            </p>
          </div>
        </div>
      </Section>
      <CTA />
    </>
  );
}
