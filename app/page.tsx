import { CTA } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import {
  AboutPreview,
  BlogPreview,
  ProcessTimeline,
  ServicesPreview,
  Testimonials,
  TrustedBy,
  WhyChooseMe
} from "@/components/sections/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <ServicesPreview />
      <AboutPreview />
      <WhyChooseMe />
      <ProcessTimeline />
      <Testimonials />
      <BlogPreview />
      <CTA />
    </>
  );
}
