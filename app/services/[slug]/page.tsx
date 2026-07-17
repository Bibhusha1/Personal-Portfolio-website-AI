import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/cta";
import { FAQ } from "@/components/sections/faq";
import { ServiceCard } from "@/components/sections/service-card";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { faqs, process, services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const Icon = service.icon;
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-glow">
            <Icon size={30} />
          </div>
          <h1 className="font-heading text-4xl font-extrabold leading-tight text-slate-950 sm:text-6xl dark:text-white">{service.title}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">{service.description}</p>
          <Button asChild href="/contact#contact-form" className="mt-8">Book Consultation</Button>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading align="left" eyebrow="Overview" title="Built around business outcomes" description={`This ${service.title.toLowerCase()} service starts with your goals, then turns strategy into practical workflows, campaigns, assets, and reporting.`} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <div key={benefit} className="rounded-2xl border border-slate-200 bg-white p-5 font-semibold text-slate-800 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100">
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="glass rounded-3xl p-7">
            <h2 className="font-heading text-2xl font-bold">Who It Is For</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Founders, service businesses, local brands, and growing teams that need clearer marketing direction and stronger execution.</p>
          </div>
          <div className="glass rounded-3xl p-7">
            <h2 className="font-heading text-2xl font-bold">Pricing Placeholder</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Custom proposal after discovery. Engagements can be structured as audits, monthly consulting, or project-based implementation.</p>
          </div>
          <div className="glass rounded-3xl p-7">
            <h2 className="font-heading text-2xl font-bold">Expected Output</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">A clear roadmap, prioritized actions, performance tracking, and recommendations that your team can actually use.</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Process" title="Simple, strategic, and measurable" />
        <div className="grid gap-5 md:grid-cols-5">
          {process.map((step, index) => (
            <div key={step} className="rounded-3xl border border-slate-200 p-6 dark:border-white/10">
              <span className="text-sm font-bold text-brand-blue">0{index + 1}</span>
              <h3 className="mt-3 font-heading font-bold">{step}</h3>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <SectionHeading eyebrow="FAQ" title="Common questions" />
        <FAQ items={faqs} />
      </Section>

      <Section>
        <SectionHeading eyebrow="Related Services" title="Services that pair well with this" />
        <div className="grid gap-6 lg:grid-cols-3">
          {related.map((item) => <ServiceCard key={item.slug} slug={item.slug} />)}
        </div>
      </Section>
      <CTA />
    </>
  );
}
