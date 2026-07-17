import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { Section, SectionHeading } from "@/components/ui/section";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Digital Bibhusha to book an AI marketing consultation."
};

export default function ContactPage() {
  return (
    <Section className="bg-slate-50 dark:bg-slate-900/40">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading align="left" eyebrow="Contact" title="Let’s build a clearer growth system" description="Share a little about your business, your goals, and the marketing challenge you want to solve." />
          <div className="grid gap-4">
            <a className="glass flex items-center gap-4 rounded-3xl p-5" href={`mailto:${brand.email}`}>
              <Mail className="text-brand-blue" /> <span>{brand.email}</span>
            </a>
            <a className="glass flex items-center gap-4 rounded-3xl p-5" href={`tel:${brand.phone}`}>
              <Phone className="text-brand-blue" /> <span>{brand.phone}</span>
            </a>
            <div className="glass flex items-center gap-4 rounded-3xl p-5">
              <MapPin className="text-brand-blue" /> <span>{brand.location}</span>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
