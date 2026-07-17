"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 1100;
      const tick = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        setCount(Number((value * progress).toFixed(value % 1 ? 1 : 0)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function Stats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="glass rounded-3xl p-6 text-center">
          <p className="font-heading text-4xl font-bold gradient-text"><CountUp value={stat.value} suffix={stat.suffix} /></p>
          <p className="mt-2 font-semibold text-slate-600 dark:text-slate-300">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
