"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-slate-900">
      {items.map((item, index) => (
        <div key={item.question}>
          <button
            type="button"
            onClick={() => setOpen(open === index ? -1 : index)}
            className="focus-ring flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left font-heading font-bold text-slate-950 dark:text-white"
            aria-expanded={open === index}
          >
            {item.question}
            <ChevronDown className={open === index ? "rotate-180 transition" : "transition"} size={20} />
          </button>
          <div className={open === index ? "px-6 pb-6 text-slate-600 dark:text-slate-300" : "hidden"}>
            {item.answer}
          </div>
        </div>
      ))}
    </div>
  );
}
