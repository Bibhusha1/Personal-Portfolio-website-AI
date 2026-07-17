"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled
            ? "border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80"
            : "border-transparent bg-white/60 backdrop-blur-md dark:bg-slate-950/60"
        )}
      >
        <nav className="premium-shell flex h-20 items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="focus-ring inline-flex items-center rounded-xl" aria-label="Digital Bibhusha home">
            <Image
              src="/logo 1.png"
              alt="Digital Bibhusha"
              width={210}
              height={64}
              priority
              className="h-12 w-auto object-contain dark:hidden"
            />
            <Image
              src="/logo 2.png"
              alt="Digital Bibhusha"
              width={210}
              height={64}
              priority
              className="hidden h-12 w-auto object-contain dark:block"
            />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "animated-link focus-ring rounded-sm text-sm font-semibold text-slate-700 dark:text-slate-200",
                  pathname === link.href && "text-brand-blue"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Button asChild href="/contact#contact-form">Book Consultation</Button>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-950 lg:hidden dark:border-white/10 dark:bg-slate-900 dark:text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        <div
          className={cn(
            "overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 lg:hidden dark:border-white/10 dark:bg-slate-950",
            open ? "max-h-96" : "max-h-0 border-transparent"
          )}
        >
          <div className="premium-shell flex flex-col gap-4 py-5">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-xl px-2 py-2 font-semibold text-slate-700 dark:text-slate-200">
                {link.label}
              </Link>
            ))}
            <Button asChild href="/contact#contact-form">Book Consultation</Button>
          </div>
        </div>
      </header>
      <ThemeToggle />
    </>
  );
}
