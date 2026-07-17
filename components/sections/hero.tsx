"use client";

import { ArrowRight, Bot, CheckCircle2, LineChart, Sparkles, Target, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionDiv, MotionH1, fadeUp, stagger } from "@/components/ui/motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.14),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(6,182,212,0.13),transparent_30%),linear-gradient(180deg,#f8fafc_0%,#ffffff_74%)] dark:bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.24),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(124,58,237,0.22),transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_78%)]" />
      <div className="premium-shell grid min-w-0 items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <MotionDiv variants={stagger} initial="hidden" animate="visible" className="min-w-0">
          <MotionDiv variants={fadeUp} className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-blue/15 bg-white/85 px-4 py-2 text-sm font-semibold text-brand-blue shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-brand-cyan">
            <Sparkles size={16} /> AI-first marketing for modern growth
          </MotionDiv>
          <MotionH1 variants={fadeUp} className="font-heading text-4xl font-extrabold leading-tight tracking-normal text-slate-950 sm:text-6xl xl:text-7xl dark:text-white">
            Helping Businesses Grow with <span className="gradient-text">AI-Powered Digital Marketing</span>
          </MotionH1>
          <MotionDiv variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl dark:text-slate-300">
            I help businesses leverage AI, automation, and digital marketing strategies to increase visibility, generate leads, and drive measurable growth.
          </MotionDiv>
          <MotionDiv variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button asChild href="/contact#contact-form">Book Consultation <ArrowRight className="ml-2" size={18} /></Button>
            <Button asChild href="/services" variant="secondary">View Services</Button>
          </MotionDiv>
        </MotionDiv>

        <MotionDiv initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative min-w-0">
          <div className="glass relative mx-auto w-full max-w-[560px] overflow-hidden rounded-[2rem] p-4 sm:p-6">
            <div className="absolute right-6 top-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-glow">
              <Bot size={28} />
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-950">
              <div className="pr-16">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue dark:text-brand-cyan">Campaign OS</p>
                <h2 className="mt-3 font-heading text-2xl font-bold text-slate-950 dark:text-white">AI Growth Dashboard</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Live signals across search, ads, content, automation, and lead quality.</p>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Lead Quality", value: "+48%", Icon: Target },
                  { label: "Organic Growth", value: "+126%", Icon: LineChart },
                  { label: "Automation Time", value: "-11h", Icon: Workflow },
                  { label: "Campaign ROI", value: "3.8x", Icon: Sparkles }
                ].map(({ label, value, Icon }) => (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
                    <Icon className="mb-4 text-brand-blue dark:text-brand-cyan" size={22} />
                    <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="mt-1 font-heading text-3xl font-bold text-slate-950 dark:text-white">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-slate-950 p-5 text-white dark:bg-white dark:text-slate-950">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="font-semibold">Next best move</p>
                  <span className="rounded-full bg-brand-cyan/20 px-3 py-1 text-xs font-bold text-brand-cyan dark:bg-brand-blue/10 dark:text-brand-blue">Priority</span>
                </div>
                <p className="text-sm leading-6 text-slate-300 dark:text-slate-600">Launch SEO content cluster, automate inquiry follow-up, and measure qualified leads weekly.</p>
              </div>

              <div className="mt-5 grid gap-3">
                {["Audience insight mapped", "Automation workflow ready", "Performance report scheduled"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200">
                    <CheckCircle2 className="text-brand-blue dark:text-brand-cyan" size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
