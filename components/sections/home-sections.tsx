"use client";

import { Award, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { BlogCard } from "@/components/sections/blog-card";
import { ServiceCard } from "@/components/sections/service-card";
import { Button } from "@/components/ui/button";
import { MotionDiv, fadeUp, stagger } from "@/components/ui/motion";
import { Section, SectionHeading } from "@/components/ui/section";
import { posts, process, services, testimonials, whyChoose } from "@/lib/data";

export function TrustedBy() {
  return (
    <Section className="py-12 sm:py-14">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Trusted by growing teams and ambitious founders</p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {["Nova", "Lumos", "Everest", "Kirana", "Aster"].map((logo) => (
          <div key={logo} className="glass grid h-20 place-items-center rounded-2xl font-heading text-lg font-bold text-slate-400 dark:text-slate-500">
            {logo}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ServicesPreview() {
  return (
    <Section id="services" className="bg-slate-50 dark:bg-slate-900/40">
      <SectionHeading eyebrow="Services" title="AI-powered marketing systems built for measurable growth" description="From strategy to automation to reporting, each service is designed to make marketing clearer, faster, and more effective." />
      <MotionDiv variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {services.slice(0, 8).map((service) => <ServiceCard key={service.slug} slug={service.slug} />)}
      </MotionDiv>
    </Section>
  );
}

export function AboutPreview() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass overflow-hidden rounded-[2rem] p-5">
          <div className="relative flex aspect-[4/5] items-end overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100 p-8 dark:from-slate-900 dark:via-slate-800 dark:to-blue-950">
            <Image
              src="/bibhusha-portrait.jpg"
              alt="Portrait of Bibhusha Bajracharya"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="relative rounded-3xl bg-white/80 p-6 shadow-premium backdrop-blur-xl dark:bg-slate-950/70">
              <Award className="mb-4 text-brand-blue" />
              <p className="font-heading text-2xl font-bold text-slate-950 dark:text-white">Bibhusha Bajracharya</p>
              <p className="mt-2 text-slate-600 dark:text-slate-300">AI Marketing Expert & Consultant</p>
            </div>
          </div>
        </div>
        <div>
          <SectionHeading align="left" eyebrow="About" title="Strategy, creativity, and AI workflows working together" description="Digital Bibhusha helps businesses turn marketing complexity into clear action. The focus is practical: stronger visibility, better lead generation, sharper content, smarter automation, and decisions backed by data." />
          <Button asChild href="/about" variant="secondary">Read More</Button>
        </div>
      </div>
    </Section>
  );
}

export function WhyChooseMe() {
  return (
    <Section className="bg-slate-50 dark:bg-slate-900/40">
      <SectionHeading eyebrow="Why Choose Me" title="A premium consulting experience with practical execution" />
      <MotionDiv variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {whyChoose.map((item) => {
          const Icon = item.icon;
          return (
            <MotionDiv variants={fadeUp} key={item.title} className="glass rounded-3xl p-6">
              <Icon className="text-brand-blue dark:text-brand-cyan" />
              <h3 className="mt-5 font-heading text-xl font-bold text-slate-950 dark:text-white">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
            </MotionDiv>
          );
        })}
      </MotionDiv>
    </Section>
  );
}

export function ProcessTimeline() {
  return (
    <Section>
      <SectionHeading eyebrow="Process" title="A clear path from discovery to scale" />
      <div className="grid gap-5 md:grid-cols-5">
        {process.map((step, index) => (
          <div key={step} className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-blue text-sm font-bold text-white">{index + 1}</span>
            <h3 className="mt-5 font-heading text-lg font-bold text-slate-950 dark:text-white">{step}</h3>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  return (
    <Section className="bg-slate-50 dark:bg-slate-900/40">
      <SectionHeading eyebrow="Testimonials" title="Calm, clear, growth-focused consulting" />
      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="glass rounded-3xl p-7">
            <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">"{item.quote}"</p>
            <div className="mt-7 border-t border-slate-200 pt-5 dark:border-white/10">
              <p className="font-heading font-bold text-slate-950 dark:text-white">{item.name}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function BlogPreview() {
  return (
    <Section>
      <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <SectionHeading align="left" eyebrow="Blog" title="Latest ideas on AI, automation, and growth" />
        <Button asChild href="/blog" variant="secondary">Read More</Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {posts.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
    </Section>
  );
}

export function ValuesList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {["Clarity before complexity", "AI with human judgment", "Honest measurement", "Consistent optimization"].map((value) => (
        <div key={value} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900">
          <CheckCircle2 className="text-brand-blue" size={20} />
          <span className="font-semibold text-slate-800 dark:text-slate-100">{value}</span>
        </div>
      ))}
    </div>
  );
}
