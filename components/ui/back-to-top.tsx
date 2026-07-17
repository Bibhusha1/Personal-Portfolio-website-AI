"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "focus-ring fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-slate-950 text-white shadow-premium transition-all duration-300 dark:bg-white dark:text-slate-950",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0"
      )}
    >
      <ArrowUp size={20} />
    </button>
  );
}
