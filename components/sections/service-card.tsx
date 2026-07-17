"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MotionDiv, fadeUp } from "@/components/ui/motion";
import { services } from "@/lib/data";

export function ServiceCard({ slug }: { slug: string }) {
  const service = services.find((item) => item.slug === slug) ?? services[0];
  const Icon = service.icon;

  return (
    <MotionDiv variants={fadeUp} className="group glass flex h-full flex-col rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-blue/30">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue/12 to-brand-cyan/12 text-brand-blue dark:text-brand-cyan">
        <Icon size={24} />
      </div>
      <h3 className="mt-6 font-heading text-xl font-bold text-slate-950 dark:text-white">{service.shortTitle}</h3>
      <p className="mt-3 flex-1 leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
      <Link href={`/services/${service.slug}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-blue">
        Learn More <ArrowRight size={17} className="transition group-hover:translate-x-1" />
      </Link>
    </MotionDiv>
  );
}
