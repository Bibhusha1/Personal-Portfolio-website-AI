import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { brand, navLinks, services } from "@/lib/data";

export function Footer() {
  const featuredServices = services.slice(0, 6);

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-16 dark:border-white/10 dark:bg-slate-950">
      <div className="premium-shell grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue via-brand-violet to-brand-cyan text-white">
              <Sparkles size={20} />
            </span>
            <span className="font-heading text-xl font-bold text-slate-950 dark:text-white">{brand.name}</span>
          </Link>
          <p className="mt-5 max-w-sm leading-7 text-slate-600 dark:text-slate-300">
            AI-powered digital marketing consulting for businesses ready to grow with clarity, automation, and measurable strategy.
          </p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Instagram, Facebook].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social profile"
                className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-brand-blue hover:text-brand-blue dark:border-white/10 dark:text-slate-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading font-bold text-slate-950 dark:text-white">Quick Links</h3>
          <div className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="animated-link w-fit text-slate-600 dark:text-slate-300">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading font-bold text-slate-950 dark:text-white">Services</h3>
          <div className="mt-5 grid gap-3">
            {featuredServices.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="animated-link w-fit text-slate-600 dark:text-slate-300">
                {service.shortTitle}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading font-bold text-slate-950 dark:text-white">Contact</h3>
          <div className="mt-5 grid gap-4 text-slate-600 dark:text-slate-300">
            <a className="flex items-center gap-3" href={`mailto:${brand.email}`}><Mail size={18} /> {brand.email}</a>
            <a className="flex items-center gap-3" href={`tel:${brand.phone}`}><Phone size={18} /> {brand.phone}</a>
            <p className="flex items-center gap-3"><MapPin size={18} /> {brand.location}</p>
          </div>
        </div>
      </div>
      <div className="premium-shell mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
        Copyright {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
