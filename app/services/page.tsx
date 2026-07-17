import type { Metadata } from "next";
import { CTA } from "@/components/sections/cta";
import { ServiceCard } from "@/components/sections/service-card";
import { MotionDiv, stagger } from "@/components/ui/motion";
import { Section, SectionHeading } from "@/components/ui/section";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore AI marketing consulting, SEO, content, paid ads, automation, analytics, lead generation, and brand strategy services."
};

export default function ServicesPage() {
  return (
    <>
      <Section className="bg-slate-50 dark:bg-slate-900/40">
        <SectionHeading eyebrow="Services" title="Premium digital marketing consulting for AI-powered growth" description="Choose focused support or combine services into a complete growth roadmap." />
        <MotionDiv variants={stagger} initial="hidden" animate="visible" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.slug} slug={service.slug} />)}
        </MotionDiv>
      </Section>
      <CTA />
    </>
  );
}
