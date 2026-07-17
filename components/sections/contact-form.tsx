"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { services } from "@/lib/data";

const formSubmitEndpoint = "https://formsubmit.co/ajax/info@bibhusha.com.np";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: "AI Marketing Consulting" }
  });

  async function onSubmit(data: ContactInput) {
    setStatus("idle");
    const response = await fetch(formSubmitEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        businessName: data.businessName,
        service: data.service,
        message: data.message,
        _subject: `New consultation inquiry from ${data.name}`,
        _template: "table",
        _captcha: "false"
      })
    });

    if (response.ok) {
      setStatus("success");
      reset({ service: "AI Marketing Consulting" });
    } else {
      setStatus("error");
    }
  }

  const inputClass = "focus-ring min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-950 dark:text-white";

  return (
    <form id="contact-form" onSubmit={handleSubmit(onSubmit)} className="glass scroll-mt-28 rounded-[2rem] p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}><input className={inputClass} {...register("name")} autoComplete="name" /></Field>
        <Field label="Email" error={errors.email?.message}><input className={inputClass} {...register("email")} type="email" autoComplete="email" /></Field>
        <Field label="Phone" error={errors.phone?.message}><input className={inputClass} {...register("phone")} autoComplete="tel" /></Field>
        <Field label="Business Name" error={errors.businessName?.message}><input className={inputClass} {...register("businessName")} /></Field>
        <Field label="Service Interested In" error={errors.service?.message}>
          <select className={inputClass} {...register("service")}>
            {services.map((service) => <option key={service.slug}>{service.title}</option>)}
          </select>
        </Field>
        <div />
        <Field label="Message" error={errors.message?.message} className="sm:col-span-2">
          <textarea className={`${inputClass} min-h-36 py-3`} {...register("message")} />
        </Field>
      </div>
      {status === "success" ? <p className="mt-5 rounded-2xl bg-emerald-50 p-4 font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">Thank you. Your message has been sent successfully.</p> : null}
      {status === "error" ? <p className="mt-5 rounded-2xl bg-red-50 p-4 font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-300">Something went wrong. Please email info@bibhusha.com.np directly.</p> : null}
      <Button type="submit" className="mt-7 w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Submit Message"} <Send className="ml-2" size={18} />
      </Button>
    </form>
  );
}

function Field({ label, error, children, className = "" }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm font-semibold text-red-600 dark:text-red-300">{error}</span> : null}
    </label>
  );
}
