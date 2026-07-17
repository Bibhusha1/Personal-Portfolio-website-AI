import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20">
      <div className="premium-shell">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-blue via-brand-violet to-brand-cyan p-8 text-white shadow-glow sm:p-12 lg:p-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-white/75">Ready to Grow Your Business?</p>
              <h2 className="mt-4 font-heading text-3xl font-bold sm:text-5xl">Book a Consultation Today.</h2>
            </div>
            <Button asChild href="/contact#contact-form" variant="secondary" className="bg-white text-slate-950">
              Book Consultation <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
